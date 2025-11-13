import LinkedList from "./linked-list.js";

const list = new LinkedList(); 
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.append("panda");


list.insertAt("zebra", 3)
console.log(list.toString());