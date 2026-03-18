// hooks/useTimezones.ts
import { useQuery } from "@tanstack/react-query";

export interface Timezone {
  key: string;
  value: string;
  abbreviation: string[];
  utc_time: string;
}

const fetchTimezones = async (): Promise<Timezone[]> => {
  const res = await fetch("https://api.apyhub.com/data/dictionary/timezone", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "apy-token":
        "APY0Jq0bCfInlWO9LUyGjBG6Qu34g66XREirvQ2alzgAUDhwSN0ild3q5yPpOg0fyUhMcYq",
    },
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data?.message || "Failed to fetch timezones");
  }

  const json = await res.json();
  return json.data || [];
};

export const useTimezones = () => {
  return useQuery<Timezone[], Error>({
    queryKey: ["timezones"],
    queryFn: fetchTimezones,
    staleTime: 1000 * 60 * 60, // 1 giờ
    retry: 1, // thử lại 1 lần nếu fail
    refetchOnWindowFocus: false,
  });
};
