// Adapted exercises. A snippet's declarations and main body are kept separate
// so every prediction can also be compiled as an independent program.
const questions = [];
const say = value => `System.out.println(${value});`;
const program = (types,body,output,why) => ({types,body,output:String(output),why});
function choose(ref,types,body,options,correct,why){
  questions.push({ref,items:[program(types,body,options[correct],why)],options});
}
choose('2:26, 28;8:2','',`int sum = 0;
for (int i = 1; i <= 4; i++) {
  if (i % 2 == 0) sum += i;
}
${say('sum')}`,['2','6','4','10'],1,'Only 2 and 4 have remainder zero when divided by 2. Their sum is 6.');
choose('2:32–35;8:3','',`int[] a = {12, 8, 15};
a[1] = a[0] + 2;
${say('a[1] + a[2]')}`,['23','27','14','29'],3,'Index 1 becomes 14. The last element is still 15.');
choose('3:12–16;8:4',`class Box {
  int size = 4;
  void grow(int n) { size += n; }
}`,`Box a = new Box();
Box b = new Box();
a.grow(3);
${say('a.size + " " + b.size')}`,['4 4','7 4','4 7','7 7'],1,'Only a grows. The explicit space separates the two field values.');
choose('3:23, 29–32;8:5',`class Wallet {
  private int cash = 20;
  public void add(int n) {
    if (n > 0) cash += n;
  }
  public int getCash() { return cash; }
}`,`Wallet w = new Wallet();
w.add(-5); w.add(10);
${say('w.getCash()')}`,['15','30','20','25'],1,'The guard rejects -5, then accepts 10. The balance becomes 30.');
choose('4:6–9, 15;8:6',`class Ticket {
  int price;
  Ticket(int n) { price = n; }
  Ticket() { price = 5; }
}`,`Ticket a = new Ticket();
Ticket b = new Ticket(12);
${say('a.price + b.price')}`,['17','12','24','10'],0,'The no-argument constructor sets 5. The other sets 12. Integer addition produces 17.');
choose('4:17–19;8:7',`class Item {
  static int count = 0;
  Item() { count++; }
}`,`new Item();
new Item();
${say('Item.count')}`,['3','1','0','2'],3,'Both constructor calls increment one shared field.');
choose('5:4–9;8:8',`class Device { int power = 10; }
class Fan extends Device {
  int speed = 3;
}`,`Fan f = new Fan();
${say('f.power * f.speed')}`,['3','13','30','10'],2,'The Fan object has inherited power and its own speed. Multiply 10 by 3.');
choose('5:14, 21–25;8:9',`class Service {
  int fee() { return 10; }
}
class Delivery extends Service {
  int fee() { return super.fee() + 5; }
}`,`Service s = new Delivery();
${say('s.fee()')}`,['15','5','20','10'],0,'The Delivery override calls the original fee method and adds 5.');
choose('6:10–14;8:10',`interface Chargeable { int fee(); }
class Parking implements Chargeable {
  public int fee() { return 4; }
}`,`Chargeable c = new Parking();
${say('c.fee() * 3')}`,['12','4','7','3'],0,'The Parking method returns 4 and the caller multiplies it by 3.');
choose('7:4–10;8:11','',`try {
  int n = Integer.parseInt("abc");
  ${say('n')}
} catch (NumberFormatException e) {
  ${say('"Invalid"')}
} finally {
  ${say('"End"')}
}`,['End','Invalid','End\nInvalid','Invalid\nEnd'],3,'Parsing fails before n can print. The handler prints Invalid, then finally prints End.');
function match(ref,items){questions.push({ref,items,options:[items[2].output,items[0].output,items[1].output]})}
match('2:11–12;8:12',[
  program('','int x = 15;\n'+say('x % 4'),3,'Three is the remainder after dividing 15 by 4.'),
  program('','int x = 3;\n'+say('x++ + 2'),5,'Postfix contributes 3 before incrementing.'),
  program('','int x = 3;\n'+say('++x + 2'),6,'Prefix increments x to 4 first.')]);
match('3:12–16, 20–22;4:8;8:13',[
  program('class A {\n  int n;\n  A(int n) { this.n = n; }\n}',say('new A(9).n'),9,'The constructor stores the supplied argument.'),
  program('class A {\n  int twice(int n) { return n * 2; }\n}',say('new A().twice(6)'),12,'The method doubles its argument.'),
  program('class A { int n = 8; }','A a = new A(), b = new A();\na.n = 2;\n'+say('b.n'),8,'Changing a leaves the separate object b unchanged.')]);
match('4:12, 17–19;5:14;8:14',[
  program('class A {\n  int f(int x) { return x + 1; }\n  int f(int x,int y) { return x + y; }\n}',say('new A().f(4, 7)'),11,'Two arguments select the addition overload.'),
  program('class A { int n = 3; }\nclass B extends A { int n = 6; }',say('new B().n'),6,'The expression uses the field declared in B, which hides the field in A.'),
  program('class A {\n  static int n = 5;\n  A() { n += 2; }\n}','new A(); new A();\n'+say('A.n'),9,'The shared value goes from 5 to 7 to 9.')]);
match('6:8–10, 13;8:15',[
  program('import java.util.ArrayList;','ArrayList<String> a = new ArrayList<>();\na.add("Java"); a.add("OOP");\n'+say('a.size()'),2,'Two strings were added to the list.'),
  program('interface A { int N = 7; }',say('A.N'),7,'N is a constant on interface A.'),
  program('interface A {\n  default int f() { return 4; }\n}\nclass B implements A {}',say('new B().f()'),4,'B uses the default implementation provided by A.')]);
match('7:5, 18–21;8:16',[
  program('class Job extends Thread {\n  public void run() {\n    System.out.println("Work");\n  }\n}','Job j = new Job();\nj.start(); j.join();\n'+say('"Done"'),'Work\nDone','join waits for the worker to finish before Done prints.'),
  program('','Thread t = new Thread();\n'+say('t.getState()'),'NEW','The thread has been constructed but not started.'),
  program('','try {\n  int b = 0;\n  System.out.println(8 / b);\n} catch (ArithmeticException e) {\n  System.out.println("Error");\n}','Error','Division by zero transfers control to the handler.')]);
function wrap(types,body){return `${types ? types+'\n' : ''}public class Demo {\n  public static void main(String[] args)${body.includes('.join()')?' throws InterruptedException':''} {\n${body.split('\n').map(s=>'    '+s).join('\n')}\n  }\n}`}
function edit(title,ref,tasks,output,starter,solution){questions.push({title,ref,tasks,output,starter,solution})}
const marks='int[] marks = {45, 70, 85, 30};';
edit('Passing marks','2:36–41;8:17',['Print only marks of at least 50.','Count passing marks inside the loop.','Accumulate their sum.','After the loop, print the count and total in that order.'],'70\n85\nPass count: 2\nPass total: 155',wrap('',`${marks}
for (int m : marks) System.out.println(m);`),wrap('',`${marks}
int count = 0, sum = 0;
for (int m : marks) {
  if (m >= 50) {
    System.out.println(m);
    count++;
    sum += m;
  }
}
System.out.println("Pass count: " + count);
System.out.println("Pass total: " + sum);`));
const show='  void show() { System.out.println(name + ": " + price); }';
edit('Product total','3:29–35;4:9, 12–16;8:18',['Initialize both fields in a constructor using this.','Make price private and add public getPrice().','Overload show(int quantity) to print the total.','Construct the bag in main and call both show methods with quantity 3 for the second call.'],'Bag: 20\nTotal: 60',wrap(`class Product {
  String name;
  int price;
${show}
}`,`Product p = new Product();
p.name = "Bag";
p.price = 20;
p.show();`),wrap(`class Product {
  String name;
  private int price;
  Product(String name, int price) {
    this.name = name;
    this.price = price;
  }
  public int getPrice() { return price; }
${show}
  void show(int quantity) {
    System.out.println("Total: " + getPrice() * quantity);
  }
}`,`Product p = new Product("Bag", 20);
p.show();
p.show(3);`));
const employee=`class Employee {
  String name;
  Employee(String name) { this.name = name; }
  int salary() { return 300; }
}`, ali=`Employee e = new Employee("Ali");
System.out.println(e.name + ": " + e.salary());`;
edit('A technician’s salary','5:14–16, 21–26;8:19',['Extend Employee with Technician.','Pass the name to the superclass constructor.','Override salary() and add 100 to super.salary().','After Ali, print the name and salary of a Technician named Sara.'],'Ali: 300\nSara: 400',wrap(employee,ali),wrap(`${employee}
class Technician extends Employee {
  Technician(String name) { super(name); }
  @Override int salary() { return super.salary() + 100; }
}`,`${ali}
Technician t = new Technician("Sara");
System.out.println(t.name + ": " + t.salary());`));
const card=`class LibraryCard {
  public void activate() {
    System.out.println("Card active");
  }
}`, activate=`LibraryCard c = new LibraryCard();
c.activate();`;
edit('Two kinds of card','6:10–17;8:20',['Declare Activatable with void activate().','Make LibraryCard implement it.','Add a default status() that prints Ready.','Implement LabCard so activate() prints Lab active.','Call activate() then status() on each card. Use an Activatable reference for the lab card.'],'Card active\nReady\nLab active\nReady',wrap(card,activate),wrap(`interface Activatable {
  void activate();
  default void status() { System.out.println("Ready"); }
}
${card.replace('LibraryCard','LibraryCard implements Activatable')}
class LabCard implements Activatable {
  public void activate() {
    System.out.println("Lab active");
  }
}`,`${activate}
c.status();
Activatable lab = new LabCard();
lab.activate();
lab.status();`));
const values=`String[] values = {"5", "abc", "0"};
for (String v : values) {`;
edit('Keep the loop running','7:4–10;8:21',['Move conversion and division into a try inside the loop.','Handle NumberFormatException with Invalid number.','Handle ArithmeticException with Cannot divide by zero.','Use finally to print Checked after every attempt.'],'20\nChecked\nInvalid number\nChecked\nCannot divide by zero\nChecked',wrap('',`${values}
  int n = Integer.parseInt(v);
  System.out.println(100 / n);
}`),wrap('',`${values}
  try {
    int n = Integer.parseInt(v);
    System.out.println(100 / n);
  } catch (NumberFormatException e) {
    System.out.println("Invalid number");
  } catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
  } finally {
    System.out.println("Checked");
  }
}`));
