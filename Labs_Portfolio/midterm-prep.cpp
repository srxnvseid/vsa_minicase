#include <bits/stdc++.h>
using namespace std;

void StackLearn()
{
    Stack <int> st;
    bool isEmpty=st.Empty();

    st.push(1); // add elements
    st.push(2);
    st.push(3);

    st.pop();  // remove the top element
    st.top()  // access the top element without removing 
    
    st.size(); // size of the stack

    for(auto &it : st)
    {
        // iterate
    }
    st=Stack<int>(); // delete the stack
}

void QueueLearn()
{
    Queue <int> q;  

    bool isEmpty=q.Empty();

    q.push(1); // enqueue
    q.push(2);
    q.push(3);  // adding elements to last position the first one is1

    q.size(); // the size of the queue

    q.front(); // accesing the front 
    q.back(); // accesing the last 

    q.pop(); // it is dequeue which removes the first element (front)

    (for auto &it : q)
    {
        iteration
    }

    q=Queue<int> (); // delete the queue
} 
void LinkedListLearn()
{
    forward_list <int> linkedlist;

    linkedlist.push_front(1); // InsertAtHead
    linkedlist.push_front(2);

    linkedlist.push_back(3); //InsertAtEnd
    linkedlist.push_back(4);

    // final list ; 2 1 3 4

    bool isEmpty=linkedlist.Empty();

    linkedlist.size(); // the size of the linked list

    linkedlist.remove(2); // removes the given value
    linkedlist.clear(); // removes the linked list completely

    for(auto &it :linkedlist)
    {
        //iterator
    }
    
}

void DequeLearn()
{
    Deque <int> dq;

    bool IsEmpty=dq.Empty(); // looking if it is empty

    dq.push_front(1);
    dq.push_front(2); // adds from front

    dq.push_back(3); // adds from back
    dq.push_back(4);

    // 2 1 3 4 (will be like this)

    dq.pop_front(); // will remove from front 
    dq.pop_back(); // will remove from the back 

    dq.size(); // the size of the deque
}

int fibonacci( int n)
{
    if (n<=0)
    {
        return 0; // base case
    }
    if (n==1)
    {
        return 1; // base case 2
    }

    return fib(n-1)*fib(n-2); 

    // the time complexity will be exponential 2^n;
}

int fact(int n)
{
    if(n<=1)
    {
        return 1;
    }
    n*fact(n-1);

    // the time complexity will be o(n)
}

long long ebob(long long a,long long b)
{
    if(a==0)
    {
        return b;
    }

    ebob(b,a%b);
}