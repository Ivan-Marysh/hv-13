const Transaction = {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw',
  };

  const account = {
    balance: 0,
    transactions: [],

    createTransaction(amount, type) {
        return{
            id:this.transactions.length + 1,
            type,
            amount,
        };
    },


    deposit(amount) {
        this.balance += amount;
        const transactions = this.createTransaction(amount, Transaction.DEPOSIT);
        this.transactions.push(transactions);
        console.log(`Поповнено на ${amount}. Баланс ${this.balance}`);
    },


    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Недостатньо коштів");
            return;
        }
    
        this.balance -= amount;
        const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
        this.transactions.push(transaction);
        console.log(`Знатья коштів ${amount}. Баланс ${this.balance}`);
    },


    getBalance() {
        return this.balance;
      },

      getTransactionDetails(id) {
        return this.transactions.find(({ id: transId }) => transId === id) || null;
      },

      getTransactionTotal(type) {
        return this.transactions
          .filter(({ type: transType }) => transType === type)
          .reduce((total, { amount }) => total + amount, 0);
      },
  };



  account.deposit(3333);
  account.deposit(167);
  account.withdraw(2978);
  account.withdraw(373);


  console.log("Баланс", account.getBalance());
  console.log("Транзакція №3", account.getTransactionDetails(3));
  console.log("Сума депозитів", account.getTransactionTotal(Transaction.DEPOSIT));
  console.log("Сума Зняття", account.getTransactionTotal(Transaction.WITHDRAW));