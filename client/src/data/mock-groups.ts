export const mockGroups = [
  {
    id: "1",
    name: "Hostel Room 304",
    description: "Monthly shared expenses",
    totalAmount: 8500,
    members: [
      { id: "1", name: "Rahul", avatar: "/avatars/rahul.jpg" },
      { id: "2", name: "Priya", avatar: "/avatars/priya.jpg" },
      { id: "3", name: "Amit", avatar: "/avatars/amit.jpg" }
    ],
    expenses: [
      { id: "1", description: "Electricity bill - August", amount: 2500, paidBy: "1" },
      { id: "2", description: "WiFi subscription", amount: 1500, paidBy: "2" },
      { id: "3", description: "Room cleaning", amount: 1000, paidBy: "3" },
      { id: "4", description: "Water dispenser refill", amount: 500, paidBy: "1" },
      { id: "5", description: "Common supplies", amount: 3000, paidBy: "2" }
    ],
    isSettled: false,
    pendingAmount: 2833,
    memberAvatars: ["/avatars/rahul.jpg", "/avatars/priya.jpg", "/avatars/amit.jpg"],
    lastExpense: "Common supplies - ₹3000"
  },
  {
    id: "2",
    name: "Project Team",
    description: "Final year project expenses",
    totalAmount: 15000,
    members: [
      { id: "1", name: "Rahul", avatar: "/avatars/rahul.jpg" },
      { id: "4", name: "Neha", avatar: "/avatars/neha.jpg" },
      { id: "5", name: "Raj", avatar: "/avatars/raj.jpg" },
      { id: "6", name: "Sneha", avatar: "/avatars/sneha.jpg" }
    ],
    expenses: [
      { id: "6", description: "Arduino components", amount: 5000, paidBy: "1" },
      { id: "7", description: "PCB printing", amount: 3000, paidBy: "4" },
      { id: "8", description: "Sensors", amount: 4000, paidBy: "5" },
      { id: "9", description: "Project report printing", amount: 3000, paidBy: "6" }
    ],
    isSettled: false,
    pendingAmount: 7500,
    memberAvatars: ["/avatars/rahul.jpg", "/avatars/neha.jpg", "/avatars/raj.jpg", "/avatars/sneha.jpg"],
    lastExpense: "Project report printing - ₹3000"
  },
  {
    id: "3",
    name: "Weekend Hackathon",
    description: "Inter-college hackathon expenses",
    totalAmount: 6000,
    members: [
      { id: "1", name: "Rahul", avatar: "/avatars/rahul.jpg" },
      { id: "2", name: "Priya", avatar: "/avatars/priya.jpg" },
      { id: "5", name: "Raj", avatar: "/avatars/raj.jpg" }
    ],
    expenses: [
      { id: "10", description: "Registration fees", amount: 3000, paidBy: "1" },
      { id: "11", description: "Food & snacks", amount: 2000, paidBy: "2" },
      { id: "12", description: "Travel", amount: 1000, paidBy: "5" }
    ],
    isSettled: true,
    pendingAmount: 0,
    memberAvatars: ["/avatars/rahul.jpg", "/avatars/priya.jpg", "/avatars/raj.jpg"],
    lastExpense: "Travel - ₹1000"
  },
  {
    id: "4",
    name: "Mess Committee",
    description: "Monthly mess fee collection",
    totalAmount: 45000,
    members: [
      { id: "1", name: "Rahul", avatar: "/avatars/rahul.jpg" },
      { id: "2", name: "Priya", avatar: "/avatars/priya.jpg" },
      { id: "3", name: "Amit", avatar: "/avatars/amit.jpg" },
      { id: "4", name: "Neha", avatar: "/avatars/neha.jpg" },
      { id: "5", name: "Raj", avatar: "/avatars/raj.jpg" }
    ],
    expenses: [
      { id: "13", description: "August mess fees", amount: 45000, paidBy: "1" }
    ],
    isSettled: false,
    pendingAmount: 36000,
    memberAvatars: ["/avatars/rahul.jpg", "/avatars/priya.jpg", "/avatars/amit.jpg", "/avatars/neha.jpg", "/avatars/raj.jpg"],
    lastExpense: "August mess fees - ₹45000"
  }
];
