// @ts-nocheck
const { error } = require("node:console");

class BankAccount{

    #balance=1000;
    constructor(owner){
        this.owner=owner;
    }

    deposit(amount){
        if(amount<=0) throw new Error('invalid amount');
        this.#balance+=amount;
    }

    getBalance(){
        return this.#balance;

    }

    getDebitAmount(value){

        return this.#balance-value;
    }

}

const bank= new BankAccount("kamesh");
bank.deposit(10000);
console.log(bank.getBalance());
console.log(bank.getDebitAmount(5000));

//"Encapsulation hides the data and exposes it only through methods, so the data stays safe and valid."