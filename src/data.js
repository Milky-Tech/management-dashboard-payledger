const queryData = {
  New: [
    {
      userId: "U12345",
      message:
        "I made a withdrawal yesterday, but the funds haven't arrived in my bank account.",
      date: "2024-06-01",
      queryNumber: "Q1001",
      queryCategory: "Withdrawal Issue",
    },
    {
      userId: "U67890",
      message:
        "My deposit was declined, but the amount was deducted from my bank account.",
      date: "2024-06-02",
      queryNumber: "Q1002",
      queryCategory: "Deposit Issue",
    },
    {
      userId: "U54321",
      message:
        "I'm unable to log into my account despite resetting my password.",
      date: "2024-06-03",
      queryNumber: "Q1003",
      queryCategory: "Account Issue",
    },
  ],
  "In Progress": [
    {
      userId: "U442346",
      message: "My app keeps crashing when I try to initiate a transfer.",
      date: "2024-06-10",
      queryNumber: "Q1010",
      queryCategory: "Technical Issue",
    },
    {
      userId: "PL00001",
      message: "My withdrawal cessful",
      date: "01-12-2023",
      queryNumber: "3481",
      queryCategory: "Deposit",
    },
  ],
  Closed: [
    {
      userId: "PL0000000001",
      message: "My withdrawal is not successful",
      date: "01-12-2024",
      queryNumber: "324981",
      queryCategory: "Deposit",
    },
  ],
};

export default queryData;
