// The 30-day course outline, taken from legacy/index.html.

export type Week = {
  week: number;
  title: string;
  summary: string;
  days: { day: number; title: string; written: boolean }[];
};

export const roadmap: Week[] = [
  {
    "week": 1,
    "title": "Foundations",
    "summary": "How interviews work, how to measure code, and the five patterns that solve most array and string questions.",
    "days": [
      {
        "day": 1,
        "title": "Start here: interviews, Big-O and Python",
        "written": true
      },
      {
        "day": 2,
        "title": "Arrays and strings",
        "written": true
      },
      {
        "day": 3,
        "title": "Hash maps and sets",
        "written": true
      },
      {
        "day": 4,
        "title": "Two pointers",
        "written": true
      },
      {
        "day": 5,
        "title": "Sliding window",
        "written": true
      },
      {
        "day": 6,
        "title": "Prefix sums and Kadane's algorithm",
        "written": true
      },
      {
        "day": 7,
        "title": "Week 1 review and first mock interview",
        "written": true
      }
    ]
  },
  {
    "week": 2,
    "title": "Core data structures",
    "summary": "The structures every interviewer expects you to know cold: what each one makes cheap, and the problems built on that.",
    "days": [
      {
        "day": 8,
        "title": "Binary search",
        "written": false
      },
      {
        "day": 9,
        "title": "Linked lists",
        "written": false
      },
      {
        "day": 10,
        "title": "Stacks and queues",
        "written": false
      },
      {
        "day": 11,
        "title": "Heaps, sorting and top-k",
        "written": false
      },
      {
        "day": 12,
        "title": "Trees I: traversal and recursion",
        "written": false
      },
      {
        "day": 13,
        "title": "Trees II: binary search trees and tries",
        "written": false
      },
      {
        "day": 14,
        "title": "Week 2 review and second mock interview",
        "written": false
      }
    ]
  },
  {
    "week": 3,
    "title": "Graphs and algorithm design",
    "summary": "Graph traversal, then the three ways of exploring choices: backtracking, dynamic programming and greedy.",
    "days": [
      {
        "day": 15,
        "title": "Graphs I: BFS, DFS and grids",
        "written": false
      },
      {
        "day": 16,
        "title": "Graphs II: ordering, connectivity and shortest paths",
        "written": false
      },
      {
        "day": 17,
        "title": "Recursion and backtracking",
        "written": false
      },
      {
        "day": 18,
        "title": "Dynamic programming I: one dimension",
        "written": false
      },
      {
        "day": 19,
        "title": "Dynamic programming II: grids, two strings and knapsack",
        "written": false
      },
      {
        "day": 20,
        "title": "Greedy algorithms and intervals",
        "written": false
      },
      {
        "day": 21,
        "title": "Week 3 review, bit tricks and third mock interview",
        "written": false
      }
    ]
  },
  {
    "week": 4,
    "title": "Design, AI engineering and the loop",
    "summary": "System design, object-oriented design, two days on building with LLMs, then behavioral prep and a full mock loop.",
    "days": [
      {
        "day": 22,
        "title": "System design I: the method and the building blocks",
        "written": false
      },
      {
        "day": 23,
        "title": "System design II: data, caching and messaging",
        "written": false
      },
      {
        "day": 24,
        "title": "System design III: full designs",
        "written": false
      },
      {
        "day": 25,
        "title": "Object-oriented design and concurrency",
        "written": false
      },
      {
        "day": 26,
        "title": "AI engineering I: building on LLMs",
        "written": false
      },
      {
        "day": 27,
        "title": "AI engineering II: agents, serving and LLM system design",
        "written": false
      },
      {
        "day": 28,
        "title": "Behavioral interviews and your story",
        "written": false
      },
      {
        "day": 29,
        "title": "Full mock loop",
        "written": false
      },
      {
        "day": 30,
        "title": "Final review and interview-week plan",
        "written": false
      }
    ]
  }
];

export const allDays = roadmap.flatMap((week) => week.days);
export const writtenCount = allDays.filter((day) => day.written).length;
