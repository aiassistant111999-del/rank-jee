import { supabase } from "@/lib/db";

export interface StudentMemory {
  userId: string;
  mastery: Record<string, number>;
  weakZones: string[];
  speedAvg: number;
}

export async function getMemory(userId: string): Promise<StudentMemory> {
  const { data, error } = await supabase
    .from("student_memory")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error || !data) {
    return {
      userId,
      mastery: {},
      weakZones: [],
      speedAvg: 0
    };
  }

  return {
    userId: data.user_id,
    mastery: data.mastery_json || {},
    weakZones: data.weak_zones || [],
    speedAvg: data.speed_avg || 0
  };
}

export async function saveMemory(memory: StudentMemory) {
  await supabase
    .from("student_memory")
    .upsert({
      user_id: memory.userId,
      mastery_json: memory.mastery,
      weak_zones: memory.weakZones,
      speed_avg: memory.speedAvg,
      updated_at: new Date().toISOString()
    });
}

export function updateMemory(memory: StudentMemory, latestAttempts: any[]): StudentMemory {
  if (!latestAttempts || latestAttempts.length === 0) return memory;
  
  let newSpeedSum = 0;
  
  latestAttempts.forEach((attempt) => {
     const topic = attempt.questions?.chapter_id || "general";
     
     // 1. Weak Zone Matrix Update
     if (!attempt.is_correct && !memory.weakZones.includes(topic)) {
        memory.weakZones.push(topic);
     }
     
     // 2. Mastery Probability Update
     if (!memory.mastery[topic]) memory.mastery[topic] = 50; 
     if (attempt.is_correct) {
        memory.mastery[topic] = Math.min(100, memory.mastery[topic] + 10);
        // Scrub from weak zones if mastery climbs over 70%
        if (memory.mastery[topic] > 70) {
           memory.weakZones = memory.weakZones.filter(t => t !== topic);
        }
     } else {
        memory.mastery[topic] = Math.max(0, memory.mastery[topic] - 15);
     }
     
     newSpeedSum += (attempt.time_taken_seconds || 30);
  });
  
  // 3. Cognitive Speed Average
  const avgAttemptSpeed = newSpeedSum / latestAttempts.length;
  memory.speedAvg = memory.speedAvg === 0 ? avgAttemptSpeed : (memory.speedAvg + avgAttemptSpeed) / 2;
  
  return memory;
}
