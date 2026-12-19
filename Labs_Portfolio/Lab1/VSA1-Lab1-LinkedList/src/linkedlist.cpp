#include <bits/stdc++.h>
using namespace std;

struct Node {
  int data;
  Node *next;
};

// funksiya adlari standart lowerCamelCase olacaq

Node *create(int data) {
  Node *newnode = new Node();
  newnode->data = data;
  newnode->next = NULL; // yeni bir node yaradilir hansi ki daxilinde bir deyer
                        // ve diger null olur
  return newnode;
}

void insertBeginning(Node *&head, int data) {
  Node *newnode = create(data);
  if (head == NULL) // list bosdursa head new node head olur
  {
    head = newnode;
    return;
  }
  newnode->next = head;
  head = newnode;
}

void insertEnd(Node *&head, int data) {
  Node *newnode = create(data); // yeni node yaradilir
  if (head == NULL) {
    head = newnode;
    return;
  }
  Node *current = head;
  while (current->next != NULL) {
    current =
        current->next; // next null deyeri qarsisina cixana qeder davam edir
  }
  current->next = newnode;
}

bool insertAt(Node *head, int key, int data) {
  Node *current = head;

  while (current != NULL && current->data != key) {
    current = current->next;
  }

  if (current == NULL) {
    return false;
  }

  Node *newnode = create(data);
  newnode->next = current->next;
  current->next = newnode;
  return true;
}

bool search(Node *head, int search) {
  Node *current = head;
  while (current != NULL) {
    if (current->data == search) // axtarilan deyer tapilsa true qaytarir
    {
      return true;
    }
    current = current->next; // Diger node gedir
  }
  return false;
}

void deleteNode(Node *&head, int data) {
  Node *current = head;
  Node *prev = NULL;

  // Eger silinecek node head-dirse
  if (current != NULL && current->data == data) {
    head = current->next; // head-i bir sonrakina atiriq
    delete current;       // memory-den silirik
    return;
  }

  // Head bashqa node-dursa, axtaririq
  while (current != NULL && current->data != data) {
    prev = current;
    current = current->next;
  }

  // Node tapilmadi
  if (current == NULL)
    return;

  prev->next =
      current->next; // A B C de B ni silmek istesek A C birlesdirilmelidir
  delete current;
}

void reverselist(Node *&head) // yalniz nodelar yer deyisir
{
  Node *next = NULL;
  Node *current = head;

  while (current != NULL) {
    Node *nextNode = current->next;
    current->next = next;
    next = current;
    current = nextNode;
  }
  head = next;
}

int len(Node *head, int data = 0) {
  Node *current = head;
  int count = 0;
  while (current != NULL) {
    count++;
    current = current->next;
  }
  return count;
}

bool findMaxMin(Node *head, int &max, int &min) {
  if (head == NULL) {
    return false;
  }

  max = head->data;
  min = head->data;
  Node *current = head->next;
  while (current != NULL) {
    if (current->data > max)
      max = current->data;
    if (current->data < min)
      min = current->data;
    current = current->next;
  }
  return true;
}

void printList(Node *head) {
  Node *current = head;
  while (current != NULL) {
    cout << current->data << " ";
    current = current->next;
  }
  cout << endl;
}

int main() {
  Node *head = create(1);
  Node *second = create(2);
  Node *third = create(3);
  head->next = second;
  second->next = third;
  // 1 -> 2 -> 3

  insertBeginning(head, 0);
  // 0 -> 1 -> 2 -> 3

  insertEnd(head, 4);
  // 0 -> 1 -> 2 -> 3 -> 4

  insertAt(head, 2, 99);
  // 0 -> 1 -> 2 -> 99 -> 3 -> 4

  deleteNode(head, 3);
  // 0 -> 1 -> 2 -> 99 -> 4

  cout << "Search (99): " << (search(head, 99) ? "Tapildi" : "Tapilmadi") << endl;
  cout << "Search (100): " << (search(head, 100) ? "Tapildi" : "Tapilmadi") << endl;

  int maxVal, minVal;
  if (findMaxMin(head, maxVal, minVal)) {
    cout << "Max: " << maxVal << ", Min: " << minVal << endl;
  }

  cout << "Length: " << len(head) << endl;

  reverselist(head);
  // 4 -> 99 -> 2 -> 1 -> 0

  cout << "Final result: ";
  printList(head);

  return 0;
}