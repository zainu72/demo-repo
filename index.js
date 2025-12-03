function BankAccount(name,balance)
{
    this.name=name;
    this.balance=balance;


    this.deposit= function(Amount)
    {
        this.balance += Amount;
        console.log(`${this.name} has deposited ${Amount}`)
    },

    this.withradwal= function(Amount)
    {
        if(Amount<=this.balance)
        {
            this.balance-=Amount;
            console.log(`${this.name} has withrawed ${Amount}`)
        }
        else
        {
            console.log(" Insuffiecient Balance")
        }
         
    }

  this.show = () =>
    {
        console.log(`${name} Balance: ${this.balance}`)
    }

}

let acc1 = new BankAccount("zain",2000);
let acc2 = new BankAccount("Rayaan",20000);

acc1.deposit(20);
acc1.show()
acc1.withradwal(200000)
acc2.withradwal(2000)
acc2.show()