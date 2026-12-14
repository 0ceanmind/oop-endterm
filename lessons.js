const sources = {
  2: ['Programming Concepts','W02_OOP_Programming_Concepts_Java.pdf'],
  3: ['Classes, Objects and Methods I','W03_OOP_Classes_Objects_Methods_I(1).pdf'],
  4: ['Classes, Objects and Methods II','W04_OOP_Classes_Objects_Methods_II(1).pdf'],
  5: ['Inheritance','W05_OOP_Inheritance.pdf'],
  6: ['Packages and Interfaces','W06_OOP_Packages_and_Interfaces.pdf'],
  7: ['Exception Handling and Multithreading','W07_OOP_Exception_Handling_Multithreading.pdf'],
  8: ['Mock exam','OOP-Mock-Exam.pdf'],
  9: ['Final class test','Endterm Test Intructions.txt']
};
const chapters = ['Opening','What changes?','Java foundations','Objects and methods','Construction and sharing','Inheritance','Packages and interfaces','Exceptions and threads','Endterm practice'];
const slides = [{title:'Object-Oriented Programming',week:0}];
// Each frame holds the focused line, the visible state and its explanation.
function lesson(week,title,ref,visual,code,...steps){
  slides.push({week,title,ref,visual,code,steps});
}
lesson(1,'Which box grows?', '3:5, 12–16;8:4', 'boxes',`class Box {
  int size = 4;
  void grow(int n) { size += n; }
}
Box a = new Box();
Box b = new Box();
a.grow(3);`,
 [5,[4,null],'A class describes the fields and methods of an object. The first new Box() creates an instance with size 4.'],
 [6,[4,4],'The second new creates a separate object. If we call a.grow(3), what happens to b?'],
 [7,[7,4],'Only a receives the call. Its size rises from 4 to 7. The other box still holds 4.']);
lesson(2,'What can a variable hold?', '2:4–8','values',`int age = 19;
age = 20;
double gpa = 3.5;
boolean active = true;
char grade = 'A';
String name = "Sara";`,
 [1,['age','19'],'A declaration gives a variable a type and a name. The initializer supplies its first value.'],
 [2,['age','20'],'Assignment replaces the value. The variable is still an int. Scope determines where its name is available.'],
 [3,['gpa','3.5'],'float and double hold floating-point numbers. The integer types are byte, short, int and long.'],
 [4,['active','true'],'A boolean holds one of two values: true or false.'],
 [5,['grade',"'A'"],'A char holds a single character like A. Here it is written in single quotes.'],
 [6,['name','"Sara"'],'String is a reference type, as are arrays. int, double, boolean and char are primitive types.']);
lesson(2,'Where does the next word go?', '2:8–9','output',`System.out.println("Hello Java");
System.out.print("OOP ");
System.out.print("Course");`,
 [1,'Hello Java\n','println moves to a new line after printing. Watch the cursor.'],
 [2,'Hello Java\nOOP ','print leaves the cursor on the same line. The space after OOP is part of the string.'],
 [3,'Hello Java\nOOP Course','Course starts exactly where the previous print stopped.']);
lesson(2,'How many groups of five?', '2:10–11','groups',`int a = 17;
int b = 5;
int groups = a / b;
int left = a % b;`,
 [1,0,'Start with 17 units. How many complete groups can you make with five units each?'],
 [3,1,'Both operands are integers. The quotient is 3 because only three groups fit.'],
 [4,2,'The remainder operator gives 2. The check is 3 × 5 + 2 = 17.']);
lesson(2,'When does x change?', '2:12, 15;8:12','pair',`int x = 3;
int a = x++ + 2;
x = 3;
int b = ++x + 2;`,
 [1,['Stored x','3','Result','?'],'Watch two values: what the expression uses and what stays in x.'],
 [2,['Stored x','4','a','5'],'Postfix uses 3 in the expression before incrementing x. So a receives 3 + 2.'],
 [3,['Stored x','3','Result','?'],'Reset x to compare the two expressions from the same starting point.'],
 [4,['Stored x','4','b','6'],'Prefix increments first. The expression uses 4, so b receives 6. Both versions leave x at 4.']);
lesson(2,'How does assignment build a result?', '2:15','values',`int x = 10;
x += 5;
x -= 3;
x *= 2;
x /= 4;`,
 ...['Start with 10. Each compound assignment reads the current value, calculates, then stores the result.','Add 5 to the current value.','Subtract 3 from 15.','Double the stored 12.','Divide 24 by 4. The final value is 6.'].map((v,i)=>[i+1,['x',[10,15,12,24,6][i]],v]));
lesson(2,'Which bits survive?', '2:17','bits',`int a = 6, b = 3;
int and = a & b;
int or  = a | b;
int xor = a ^ b;
int left  = a << 1;
int right = a >> 1;`,
 [2,['&',2],'Read each column separately. AND keeps a 1 only where both inputs have a 1.'],
 [3,['|',7],'OR keeps a 1 wherever at least one input has a 1.'],
 [4,['^',5],'XOR keeps the columns where the two bits differ.'],
 [5,['<<',12],'Shift the bits of 6 one position left. The low position fills with 0.'],
 [6,['>>',3],'Shift the positive value 6 right by one place. The result is 3.']);
lesson(2,'Which condition wins?', '2:13–16, 18–21','flow',`int age = 22;
boolean hasID = true;
boolean ok = age >= 18 && hasID;
String entry = ok ? "Yes" : "No";
boolean flag = age < 18 || !hasID;`,
 [3,['22 >= 18','true','true'],'Both conditions must be true for &&. Here the age check passes and hasID is true.'],
 [4,['ok','true','Yes'],'The ternary operator selects the first value for true and the second for false.'],
 [5,['false || false','false'],'The ! operator reverses hasID. Neither side of || is true, so flag is false.']);
lesson(2,'Where does execution stop?', '2:18, 21–22, 28','flow',`int day = 3;
switch (day) {
  case 1: printDay("Sunday"); break;
  case 2: printDay("Monday"); break;
  case 3: printDay("Tuesday"); break;
  default: printDay("Invalid day");
}`,
 [1,['day','3'],'An if / else-if ladder takes the first true branch. This switch compares one value with case labels.'],
 [5,['case 3','Tuesday'],'The matching case calls printDay with Tuesday. Here printDay stands for a method that prints its argument.'],
 [5,['Tuesday','break','Exit'],'break exits the switch. The default branch handles an unmatched value.']);
lesson(2,'Can the loop run zero times?', '2:23–26','pair',`int n = 5;
while (n < 3) {
  n++;
}
do {
  n++;
} while (n < 3);`,
 [2,['while runs','0','n','5'],'while checks first. Five is already too large, so the body never runs.'],
 [6,['do runs','1','n','6'],'do-while runs the body before the first test. The increment changes n to 6.'],
 [7,['do runs','1','n','6'],'The condition is false. The second loop stops after exactly one pass.']);
lesson(2,'Which numbers reach the console?', '2:26, 28–31','strip',`for (int i = 1; i <= 10; i++) {
  if (i == 6) break;
  if (i == 3) continue;
  System.out.print(i + " ");
}`,
 [1,[0,0,0,0,0,0],'A for loop sets up i, tests the limit, and updates i after each completed pass.'],
 [4,[1,1,0,0,0,0],'The first two passes reach print.'],
 [3,[1,1,-1,0,0,0],'At 3, continue skips the print but allows the loop to advance.'],
 [4,[1,1,-1,1,1,0],'The next two passes print 4 and 5.'],
 [2,[1,1,-1,1,1,-1],'At 6, break exits the loop. The output is 1 2 4 5. A return would exit the whole method.']);
lesson(2,'Which array cell changes?', '2:32–36;8:3','array',`int[] a = {12, 8, 15};
a[1] = a[0] + 2;
System.out.println(a[1] + a[2]);`,
 [1,[[12,8,15],-1,'length = 3'],'An array holds a fixed number of elements of one type. Its first index is 0 and its last is length minus 1.'],
 [2,[[12,8,15],0,'Read 12'],'First read a[0]. Add 2 to obtain 14.'],
 [2,[[12,14,15],1,'Write 14'],'Only the middle cell changes. The old 8 is replaced.'],
 [3,[[12,14,15],2,'14 + 15 = 29'],'Read the updated array, not its initial values. The last two cells now add up to 29.']);
lesson(2,'How does a loop read a matrix?', '2:27, 35–38','matrix',`int[][] m = {{1, 2, 3}, {4, 5, 6}};
for (int r = 0; r < m.length; r++) {
  for (int c = 0; c < m[r].length;
       c++) {
    System.out.print(m[r][c]);
  }
}`,
 ...[1,2,3,4,5,6].map((v,i)=>[5,i,['The outer loop chooses row 0. The inner loop starts at column 0.','Only the column changes. The next value is 2.','Column 2 is the last valid index in this row.','Row 1 starts a new inner loop at column 0.','The selected value is m[1][1].','The output is 123456. No spaces or newlines were printed.'][i]]));
lesson(2,'Which marks count?', '2:36–41;8:17','marks',`int[] marks = {45, 70, 85, 30};
int count = 0, sum = 0;
for (int m : marks) {
  if (m >= 50) {
    count++;
    sum += m;
  }
}`,
 [2,[-1,0,0],'An enhanced for loop reads each value. Keep a count and a running sum for passing marks only.'],
 [4,[0,0,0],'45 is below the threshold. Neither variable changes.'],
 [6,[1,1,70],'70 qualifies. Add one to count and 70 to sum.'],
 [6,[2,2,155],'85 qualifies too. The new total is 70 + 85.'],
 [4,[3,2,155],'30 does not qualify. Two marks passed, with a total of 155.']);
lesson(3,'What does a class describe?', '3:3–8, 10–17;4:6','profile',`class StudentProfile {
  String name;
  int gpa;
  boolean active;
}
StudentProfile a = new StudentProfile();
a.name = "Ahmad"; a.gpa = 80; a.active = true;
StudentProfile b = new StudentProfile();
b.name = "Sara"; b.gpa = 70;`,
 [1,['StudentProfile','name','gpa','active'],'A class defines a type. Fields describe state, while methods describe actions. This excerpt shows the fields.'],
 [6,['a','null','0','false'],'The new object starts with default field values. The variable a holds a reference to it.'],
 [7,['a','Ahmad','80','true'],'Dot notation selects a field on an object. These three assignments fill in Ahmad’s profile.'],
 [8,['b','null','0','false'],'The second new creates a separate object with its own default values. Ahmad’s profile stays unchanged.'],
 [9,['b','Sara','70','false'],'Only b.name and b.gpa are assigned. Sara’s active field keeps its default value, false.']);
lesson(3,'What goes in and what comes back?', '3:17–25;8:13','flow',`int twice(int n) {
  return n * 2;
}
// In the caller:
int result = twice(6);`,
 [5,['Argument','6'],'The caller passes an argument. The parameter n receives that value.'],
 [2,['n = 6','6 × 2','12'],'The method calculates with its parameter. Its declared return type is int.'],
 [5,['return 12','result = 12'],'return sends the value to the caller. A void method performs work without returning a value.']);
lesson(3,'Who can change the balance?', '3:23, 26–32;8:5','values',`private int cash = 20;
public void add(int n) {
  if (n > 0) cash += n;
}
public int getCash() {
  return cash;
}`,
 [1,['cash','20'],'The private field belongs to the wallet. Outside callers use its public methods.'],
 [3,['add(-5)','20'],'The guard rejects a negative amount. The caller cannot bypass it by assigning to this private field directly.'],
 [3,['add(10)','30'],'A positive amount passes the check. The method controls the change.'],
 [6,['getCash()','30'],'The getter returns the current balance. This combination of private data and controlled operations is encapsulation.']);
lesson(3,'Who can reach a field?', '3:26–31','access',`public int id;
protected int level;
int credits;
private int balance;`,
 [1,0,'A public member is accessible wherever its containing type is accessible.'],
 [2,1,'protected includes the same package and allows subclass access across packages under special rules.'],
 [3,2,'With no access modifier, other classes in the same package can use the member.'],
 [4,3,'A private field like balance is for use inside its own class in this example.']);
lesson(3,'Which yearLevel gets the value?', '3:33–35','pair',`int yearLevel;
void setYearLevel(int yearLevel) {
  yearLevel = yearLevel;
  // Replace the line above with:
  // this.yearLevel = yearLevel;
}`,
 [2,['Parameter','3','Field','0'],'Call setYearLevel(3) on a new Student. The parameter and the field have the same name.'],
 [3,['Parameter','3','Field','0'],'Both names refer to the parameter. Assigning it to itself leaves the field unchanged.'],
 [5,['Parameter','3','Field','3'],'With the replacement line, this selects the receiving object. The field now takes the parameter’s value.']);
lesson(4,'How does an object start?', '4:4–11, 13, 15;8:6','pair',`class Ticket {
  int price;
  Ticket() { price = 5; }
  Ticket(int price) {
    this.price = price;
  }
}`,
 [2,['Ticket()','?','Ticket(12)','?'],'A constructor has the class name and no return type. It sets up the instance as part of creation.'],
 [3,['Ticket()','5','Ticket(12)','?'],'new Ticket() calls the no-argument constructor. Its assignment replaces the int field’s default 0.'],
 [5,['Ticket()','5','Ticket(12)','12'],'new Ticket(12) selects the other constructor. Different parameter lists allow both forms.']);
lesson(4,'Which overload matches?', '4:12–16;8:14','flow',`int f(int x) {
  return x + 1;
}
int f(int x, int y) {
  return x + y;
}`,
 [1,['f(4)','4 + 1','5'],'One argument selects the first method. Java resolves the overload at compile time.'],
 [4,['f(4, 7)','4 + 7','11'],'Two arguments select the second method. Parameter count, types or their order can distinguish overloads.'],
 [4,['Same list','Conflict'],'Changing only the return type would not create another overload.']);
lesson(4,'Who owns the counter?', '4:17–20;8:7','static',`class Item {
  static int count = 0;
  Item() { count++; }
}
Item a = new Item();
Item b = new Item();`,
 [2,0,'A static field belongs to the class. There is one counter before either object is constructed.'],
 [5,1,'The constructor increments the class field when a is created.'],
 [6,2,'Creating b increments the same counter. Each object can still have its own instance fields.']);
lesson(4,'When can memory be reclaimed?', '4:21–25','link',`Student s = new Student();
s = null;
System.gc();`,
 [1,1,'The reference s reaches a Student object. Assume there is no other live reference to it.'],
 [2,0,'Assigning null removes the last path. The object is now eligible for garbage collection.'],
 [3,0,'System.gc() is a request, not a guarantee. Collection timing is uncertain. Do not rely on the deprecated finalize() method.']);
lesson(5,'What does a subclass inherit?', '5:4–13, 27','tree',`class Student extends Person {}
class PostgraduateStudent
    extends Student {}
class Lecturer extends Person {}`,
 [1,0,'Single inheritance: a Student is a Person. A Java class directly extends only one class and can reuse accessible members.'],
 [3,1,'Multilevel inheritance: Student becomes the superclass for PostgraduateStudent.'],
 [4,2,'Hierarchical inheritance: Student and Lecturer share Person. Keep common behavior in the parent.']);
lesson(5,'Which constructor runs first?', '5:14–16, 26','flow',`class Student extends Person {
  int id;
  Student(String name, int id) {
    super(name);
    this.id = id;
  }
}`, [3,['Mariam','550'],'Creating Student with these arguments starts a chain of constructor calls.'],
 [4,['Person','Mariam'],'super(name) calls the parent constructor. Person initializes the name before Student assigns its id.'],
 [5,['Mariam','550'],'The Student constructor continues. this.id names the field on the new object.']);
lesson(5,'Which fee method runs?', '5:14, 21–25;8:9','dispatch',`class Service {
  int fee() { return 10; }
}
class Delivery extends Service {
  @Override int fee() {
    return super.fee() + 5;
  }
}`,
 [4,0,'Suppose Service s = new Delivery(). The reference type is Service. Which method does s.fee() call?'],
 [5,1,'The object is a Delivery, so its override runs. Overriding keeps the signature and supplies a new implementation.'],
 [2,2,'super.fee() calls the Service version directly. It returns 10.'],
 [6,3,'Delivery adds 5 and returns 15. The runtime object controls this call, unlike compile-time overload selection.']);
lesson(5,'What does final prevent?', '5:17–21;6:10, 12','flow',`final class UniversityPolicy {}
class Student {
  final void showUniversity() {}
}
interface Registrable {
  int PASS_MARK = 50;
}`,
 [1,['final class','No subclass'],'A final class cannot be extended. It can still define fields and methods.'],
 [3,['final method','No override'],'Student can have subclasses, but they cannot replace this method. An override also cannot narrow access.'],
 [6,['PASS_MARK','50'],'Interface fields are implicitly public, static and final. This constant cannot be reassigned.']);
lesson(6,'How does Java find Student?', '6:4–9','path',`package university.services;
import university.students.Student;
class Registration {
  Student student;
}`, [1,['university','services','Registration'],'A package groups related types and helps avoid name clashes. Its declaration applies to this source file.'],
 [2,['university','students','Student'],'An import lets the compiler resolve a simple name. It does not copy the class. A wildcard does not include subpackages.'],
 [4,['Student','student'],'The field uses the imported type. The full name university.students.Student also works without the import.']);
lesson(6,'What does an interface promise?', '6:10–12, 14, 16–17;8:10','flow',`interface Chargeable {
  int fee();
}
class Parking implements Chargeable {
  public int fee() { return 4; }
}`, [2,['Chargeable','fee()'],'The interface specifies a capability. Its abstract operation has no body here.'],
 [4,['Parking','implements'],'A concrete class must provide the required operation. It can implement more than one interface.'],
 [5,['fee()','4','4 × 3 = 12'],'A Chargeable reference can point to a Parking object. Its public fee method supplies the value.']);
lesson(6,'Where does the method live?', '6:10, 13–14;8:15','flow',`interface UniversityUser {
  void login();
  default void showUniversity() {
    System.out.println("NUST");
  }
  static boolean isPass(int m) {
    return m >= 50;
  }
}`, [2,['login()','Class'],'The implementing class supplies the required login behavior.'],
 [3,['default','NUST'],'An implementing object can use the default method without providing its own version.'],
 [6,['isPass(72)','true'],'Call UniversityUser.isPass(72) on the interface itself. The static method belongs to the interface.']);
lesson(6,'Can one contract combine two?', '6:14–16','contract',`interface ReportService
    extends Printable, Downloadable {}
class GradeReport
    implements ReportService {
  public void print() { /* ... */ }
  public void download() { /* ... */ }
}`, [2,0,'An interface can extend multiple interfaces. ReportService combines two sets of requirements.'],
 [4,1,'GradeReport implements the combined interface. It must satisfy both contracts.'],
 [6,2,'The concrete class supplies both public methods. This does not require two parent classes.']);
lesson(7,'What kind of failure is it?', '7:3–4, 8–10, 14','flow',`// Checked exception
IOException
// Unchecked exception
ArithmeticException
// Error
OutOfMemoryError`, [2,['Checked','IOException'],'The compiler requires a checked exception to be handled or declared.'],
 [4,['Unchecked','RuntimeException'],'ArithmeticException is a RuntimeException subclass. Integer division by zero is one example.'],
 [6,['Throwable','Error'],'Errors represent serious conditions. Exception and Error both descend from Throwable.']);
lesson(7,'Which path reaches finally?', '7:4–10;8:21','exception',`try {
  int n = Integer.parseInt(v);
  System.out.println(100 / n);
} catch (NumberFormatException e) {
  System.out.println("Invalid number");
} catch (ArithmeticException e) {
  System.out.println("Zero");
} finally { System.out.println("Checked"); }`,
 [3,['"5"','20'],'Parsing succeeds, then 100 / 5 prints 20. The catch blocks are skipped. finally prints Checked.'],
 [4,['"abc"','Invalid number'],'Conversion fails before division. The matching number handler runs, followed by finally.'],
 [6,['"0"','Zero'],'Zero parses successfully. Integer division fails, so a different handler runs. finally still prints Checked.']);
lesson(7,'Does throws raise an exception?', '7:4, 11–14','flow',`void checkAge(int age)
    throws IllegalArgumentException {
  if (age < 18) {
    throw new IllegalArgumentException();
  }
}`, [2,['throws','Declaration'],'The method signature announces a possible exception. The declaration itself does not raise it.'],
 [3,['age = 22','Return'],'The test is false, so the method finishes normally.'],
 [4,['age = 15','throw'],'This statement explicitly throws an exception object. A matching catch can handle it.']);
lesson(7,'What starts a new thread?', '7:16–22, 24–25','thread',`class Job implements Runnable {
  public void run() {
    System.out.println("Work");
  }
}
Thread t = new Thread(new Job());
t.start();`, [1,0,'A process has its own address space. A thread runs work inside a process. Define work with Runnable or extend Thread.'],
 [6,1,'The Thread object exists but has not started. Its state is NEW.'],
 [7,2,'start() schedules the work. RUNNABLE includes being ready or executing. Calling run() directly would not start a new thread.'],
 [3,3,'After run() finishes, the thread is TERMINATED. This is one possible path through the states.']);
lesson(7,'Why might a thread pause?', '7:18–19, 24–25','flow',`// Waiting for a monitor
BLOCKED
// Waiting without a time limit
WAITING
// Waiting with a time limit
TIMED_WAITING`, [2,['Monitor busy','BLOCKED'],'A thread can block while waiting to acquire an intrinsic monitor lock.'],
 [4,['No time limit','WAITING'],'An untimed join can make the caller wait for another thread to terminate.'],
 [6,['sleep(1000)','TIMED_WAITING'],'sleep temporarily pauses the current thread. It does not establish a reliable order between two workers.']);
lesson(7,'Which line must come last?', '7:19, 21, 23–25;8:16','lanes',`a.start();
b.start();
a.join();
b.join();
System.out.println("Both finished");`, [2,0,'Each worker prints 1, 2 and 3 in order. Predict how their lines might interleave.'],
 [3,1,'One possible schedule alternates A and B. The main thread waits for A to finish.'],
 [4,2,'Another schedule lets B run twice first. The main thread also waits for B. Shared updates may need synchronization.'],
 [5,3,'After both joins complete normally, both workers have ended. Only the final message has a fixed position across these runs.']);
lesson(8,'Where are the marks?', '9:1–4;8:1, 17–21','exam',``,
 [0,0,'Ten multiple-choice questions ask for the output of short programs. Trace the values before reading the options.'],
 [0,1,'Five matching questions contain three programs each. Start with fresh variables for each program.'],
 [0,2,'Five short answers carry 75 marks. Make four or five changes per program, then check the exact output. Start a practice set when ready.']);
