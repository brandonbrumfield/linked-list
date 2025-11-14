import LinkedList from "./linked-list.js";

const list = new LinkedList(); 
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.append("panda");


list.pop()
console.log(list.toString());
//console.log(list.tail);