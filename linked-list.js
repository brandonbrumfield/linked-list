export default class LinkedList {

    head = null;
    tail = null;

    append(value) {
        if (this.head == null) {
            this.head = new Node(value, null);
            this.tail = this.head;
        }

        else {
            this.tail.nextNode = new Node(value, null);
            this.tail = this.tail.nextNode;
        }
    }

    prepend(value) {
        if (this.head == null) {
            this.head = new Node(value, null);
            this.tail = this.head;
        }

        else {
            this.head = new Node(value, this.head)
        }
    }

    size() {
        let node = this.head;
        let counter = 0;
        while (node != null) {
            counter += 1;
            node = node.nextNode;
        }

        return counter;

    }

    getHead() {
        return this.head;
    }

    getTail() {
        return this.tail;
    }

    at(index) {
        let node = this.head;
        let counter = 0;
        while (node != null) {
            if (counter == index) {
                return node;
            }
            counter += 1;
            node = node.nextNode; 

        }
    }

    pop() {
        let node = this.head;
        while (node.nextNode.nextNode != null) {
            node = node.nextNode;
        }

        node.nextNode = null;
        this.tail = node;

    }

    contains(value) {
        let node = this.head;
        while (node != null) {
            if (node.value == value) {
                return true;
            }
            node = node.nextNode; 

        }

        return false;
    }

    find(value) {
        let node = this.head;
        let counter = 0;
        while (node != null) {
            if (node.value == value) {
                return counter;
            }
            counter += 1;
            node = node.nextNode; 

        }

        return null;

    }

    toString() {
        let node = this.head;
        let string = "";
        while (node != null) {
            string += `(${node.value}) -> `
            node = node.nextNode;
        }

        string += "null"
        return string;
    }

    insertAt(value, index) {
        let node = this.head;
        let counter = 0;
        
        if (index == 0) {
            this.prepend(value);
            return;
        }

        while (node != null) {

            if (node.nextNode == null) {
                node.nextNode = new Node(value, null);
                this.tail = node.nextNode;
                return;
                
            }
            
            else if (counter == (index - 1)) {
                node.nextNode = new Node(value, node.nextNode);
                return;
            }
            counter += 1;
            node = node.nextNode; 

        }
    }

    removeAt(index) {
        let node = this.head;
        let counter = 0;

        if (index == 0) {
            this.head = node.nextNode;
            return;
        }

        while (node != null) {
            
            if (counter == (index - 1)) {
                
                node.nextNode = node.nextNode.nextNode; 

                if (node.nextNode == null) {
                    this.tail = node;
                    return;
                }
            }

            counter += 1;
            node = node.nextNode;

        }


    }
}

class Node {

     value = null;
     nextNode = null;

    constructor(value, nextNode) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

