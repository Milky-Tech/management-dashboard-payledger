exports.handler = async function (event, context) {
  const path = event.path.split("/").pop();
  // Example: serve some data
  const data = {
    admin: [{ email: "payledger@admin.com", password: "payledger" }],
    queryData: {
      New: [
        {
          username: "Jamiu",
          uid: "U12345",
          message: [
            {
              sender: "user",
              text: "Hi, I need help with my account.",
              timeStamp: "2024-12-23To7:46:00Z",
            },
            {
              sender: "admin",
              text: "Hello John, how can I assist you today?",
              timeStamp: "2024-12-23To7:46:00Z",
            },
            {
              sender: "user",
              text: "I can't log in to my dashboard.",
              timeStamp: "2024-12-23To7:46:00Z",
            },
            {
              sender: "admin",
              text: "Can you confirm if you're using the correct email address?",
            },
            { sender: "user", text: "Yes, I'm sure it's the right one." },
          ],
          date: "2024-06-01",
          queryNumber: "Q1001",
          queryCategory: "Withdrawal Issue",
        },
        {
          username: "Ope",
          uid: "U67890",
          message: [
            {
              sender: "user",
              text: "Hi, I need help with my account.",
              timeStamp: "2024-12-23To7:46:00Z",
            },
            {
              sender: "admin",
              text: "Hello John, how can I assist you today?",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "user",
              text: "I can't log in to my dashboard.",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "admin",
              text: "Can you confirm if you're using the correct email address?",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "user",
              text: "Yes, I'm sure it's the right one.",
              timeStamp: "2024-12-23To7:50:00Z",
            },
          ],
          date: "2024-06-02",
          queryNumber: "Q1002",
          queryCategory: "Deposit Issue",
        },
        {
          username: "Michael",
          uid: "U54321",
          message: [
            {
              sender: "user",
              text: "I'm unable to log into my account despite resetting my password.",
              timeStamp: "2025",
            },
          ],
          date: "2024-06-03",
          queryNumber: "Q1003",
          queryCategory: "Account Issue",
        },
      ],
      InProgress: [
        {
          username: "Donald",
          uid: "U442346",
          message: [
            {
              sender: "user",
              text: "My app keeps crashing when I try to initiate a transfer.",
              timeStamp: "2025",
            },
          ],
          date: "2024-06-10",
          queryNumber: "Q1010",
          queryCategory: "Technical Issue",
        },
        {
          username: "Chike",
          uid: "PL00001",
          message: [
            {
              sender: "user",
              text: "Hi, I need help with my account.",
              timeStamp: "2024-12-23To7:46:00Z",
            },
            {
              sender: "admin",
              text: "Hello John, how can I assist you today?",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "user",
              text: "I can't log in to my dashboard.",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "admin",
              text: "Can you confirm if you're using the correct email address?",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "user",
              text: "Yes, I'm sure it's the right one.",
              timeStamp: "2024-12-23To7:50:00Z",
            },
          ],
          date: "01-12-2023",
          queryNumber: "3481",
          queryCategory: "Deposit",
        },
      ],
      Closed: [
        {
          username: "Beauty",
          uid: "PL0000000001",
          message: [
            {
              sender: "user",
              text: "Hi, I need help with my account.",
              timeStamp: "2024-12-23To7:46:00Z",
            },
            {
              sender: "admin",
              text: "Hello John, how can I assist you today?",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "user",
              text: "I can't log in to my dashboard.",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "admin",
              text: "Can you confirm if you're using the correct email address?",
              timeStamp: "2024-12-23To7:50:00Z",
            },
            {
              sender: "user",
              text: "Yes, I'm sure it's the right one.",
              timeStamp: "2024-12-23To7:50:00Z",
            },
          ],
          " date": "01-12-2024",
          queryNumber: "324981",
          queryCategory: "Deposit",
        },
      ],
    },
    transactions: [
      {
        transaction_id: "TX1234567890",
        sender: "0xA34f5b5678C1D9EFA1234567890abcdE1234567",
        recipient: "0xE23456f7B89F12B0345678901d9FBC9A234567D",
        amount: 0.015,
        currency: "ETH",
        status: "Success",
        timestamp: "2025-03-18T14:30:00Z",
        transaction_fee: 0.0005,
        block_number: "12456023",
        method: "Transfer",
        confirmation_time: "1 min",
      },
      {
        transaction_id: "TX9876543210",
        sender: "0xB23C4f5a6789A0dD3F4b56AB123C4d5678901A2",
        recipient: "0xF1A23457B8c9DAf1F1234567890aBC67f123456",
        amount: 50,
        currency: "BTC",
        status: "Pending",
        timestamp: "2025-03-18T13:00:00Z",
        transaction_fee: 0.0002,
        block_number: "2045602",
        method: "Withdrawal",
        confirmation_time: "Waiting for block confirmation",
      },
      {
        transaction_id: "TX5678901234",
        sender: "0x123AB56fC7890DdC1F8D23456eC7890B1C234567",
        recipient: "0xC0D234ABf1236789D34567B8AB9C67890123456",
        amount: 200,
        currency: "USDT",
        status: "Success",
        timestamp: "2025-03-17T10:45:00Z",
        transaction_fee: 1,
        block_number: "34567891",
        method: "Deposit",
        confirmation_time: "10 mins",
      },
    ],
    users: [
      {
        user_id: "U123456",
        username: "johndoe_99",
        email: "johndoe@example.com",
        account_status: "Active",
        last_login: "2025-03-18T15:00:00Z",
        wallet_balance: 1.5,
        currency: "ETH",
        kyc_status: "Verified",
        risk_level: "Low",
      },
      {
        user_id: "U987654",
        username: "maryjane_07",
        email: "maryjane@example.com",
        account_status: "Suspended",
        last_login: "2025-03-12T09:30:00Z",
        wallet_balance: 0.0,
        currency: "BTC",
        kyc_status: "Pending",
        risk_level: "High",
      },
      {
        user_id: "U111222",
        username: "will_smith",
        email: "will.smith@example.com",
        account_status: "Active",
        last_login: "2025-03-18T16:45:00Z",
        wallet_balance: 10.2,
        currency: "USDT",
        kyc_status: "Verified",
        risk_level: "Medium",
      },
    ],
    fraud: [
      {
        fraud_id: "FRAUD1234",
        user_id: "U987654",
        reason: "Multiple high-value withdrawals in a short period",
        status: "Under Investigation",
        timestamp: "2025-03-18T10:00:00Z",
        suspicious_transactions: [
          {
            transaction_id: "TX9876543210",
            amount: 50,
            currency: "BTC",
            status: "Pending",
          },
          {
            transaction_id: "TX1234567891",
            amount: 75,
            currency: "ETH",
            status: "Failed",
          },
        ],
      },
      {
        fraud_id: "FRAUD5678",
        user_id: "U111222",
        reason: "Unusual account activity detected from multiple IPs",
        status: "Suspended",
        timestamp: "2025-03-17T18:00:00Z",
        suspicious_transactions: [
          {
            transaction_id: "TX5678901234",
            amount: 200,
            currency: "USDT",
            status: "Success",
          },
        ],
      },
    ],
    report: {
      total_transactions: 10234,
      total_volume: 1200000,
      successful_transactions: 10100,
      " failed_transactions": 134,
      total_fraud_cases: 15,
      average_transaction_value: 117.5,
      currency_distribution: {
        ETH: 600000,
        BTC: 300000,
        " USDT": 300000,
      },
      user_activity: {
        new_users: 150,
        active_users: 1250,
        suspended_users: 10,
      },
      fraud_prevention: {
        alerts_triggered: 20,
        cases_resolved: 12,
        cases_pending: 8,
      },
    },
    alert: [
      {
        alert_id: "A123",
        alert_type: "System Downtime",
        message:
          "Blockchain network downtime detected, service restoration in progress.",
        " severity": "High",
        timestamp: "2025-03-18T17:00:00Z",
        status: "Resolved",
      },
      {
        alert_id: "A124",
        alert_type: "Security Breach",
        message: "Suspicious login activity detected on multiple accounts.",
        " severity": "Medium",
        timestamp: "2025-03-18T15:45:00Z",
        status: "Under Investigation",
      },
      {
        alert_id: "A125",
        alert_type: "Transaction Delay",
        message:
          "Transactions are delayed due to network congestion, please be patient.",
        " severity": "Low",
        timestamp: "2025-03-18T14:30:00Z",
        status: "Resolved",
      },
    ],
  };
};
