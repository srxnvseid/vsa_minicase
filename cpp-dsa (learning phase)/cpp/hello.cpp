#include <cmath>
#include <corecrt_startup.h>
#include <cstddef>
#include <cstdlib>
#include <iostream>
#include <iterator>
#include <string>

using namespace std;
using integer=int; // eyniseydir
typedef int tameded; // eyniseydir



int fact(int num) {
  int p = 1;
  if (num == 0) {
    return 1;
  } else {
    do {
      p *= num;
      --num;
    } while (num >= 1);
    return p;
  }
}

void HBD(string name){
    cout<< "Happy birthday!! " << name << endl;
    cout<< "Happy birthday!! " << name << endl;
    cout<< "Happy birthday!! " << name << endl;
}

int randNum()
{
    int random=rand();
    return random;
}

void findMustang()
{
    string cars [] = {"Mustang","Mercedes","Bmw","Audi"};
    int indexOfMustang=cars->find("Mustang");
    cout<< "Mustang is at "<< indexOfMustang;

}

int findMax(int array [],int length)
{
    int max=0;
    int min=array[0];
    for(int i=0;i<length;i++)
    {
        if (min<=array[i])
        max=array[i];
    }
    return max;
}

// int searchArray(int array[],int size,int MyNum)
// {
//   int index;
//   for (int i=0;i<size;size++)
//   {
//     index=i;
//     if (array[i]==MyNum)
//     {
//       return index;
//     }
//     else{
//       return 0;
//     }
//   }

void BubbleSortAscending(int array[],int size)
{
  int temp;
  for (int i=0;i<size-1;i++)
  {
    for (int j=0;j<size-i-1;j++)
    {
      if(array[j]>array[j+1])
      {
        temp=array[j];
        array[j]=array[j+1];
        array[j+1]=temp;

      }
    }
  }
}

bool findPolindrome(int num) //121
{
  int original=num;
  int reversed;
  while(num>0)
  {
    reversed=(reversed)*10+num%10; //1 //12 //120 //121
    num=num/10; //12 //1

  }

  if(original==reversed)
  {
    return true;
  }
  else{
    return false;
  }
}

void addElements(string foods[],int size)
{
  for (int i=0;i<size;i++)
  {
    cout<< "Enter a food: " <<"#"<< i+1<<" ";
    cin>> foods[i];
  }
}

void MultiDimensionalArraysPrint()
{
  string cars [][3] ={{"BMW","MERCEDES","AUDI"},
                      {"F10","C63AMG","A6"},
                      {"I8","W210","A10"}};
    cout<<cars[1][0];
                    
}
void SizeOfMultiDimensionalArray()
{
  string cars [][3] ={{"BMW","MERCEDES","AUDI"},
                      {"F10","C63AMG","A6"},
                      {"I8","W210","A10"}};
  

  int rows=sizeof(cars)/sizeof(cars[0]);
  int columns=sizeof(cars[0])/sizeof(cars[0][0]);

  cout<<"rows:"<<rows<<","<<"columns:"<<columns;
  

}

void MultiDimensionalTablePrint()
{
  string cars [][3] ={{"BMW","MERCEDES","AUDI"},
                      {"F10","C63AMG","A6"},
                      {"I8","W210","A10"}};
  

  int rows=sizeof(cars)/sizeof(cars[0]);
  int columns=sizeof(cars[0])/sizeof(cars[0][0]);

  for (int i=0;i<rows;i++) {
    for (int j=0;j<columns;j++)
    {
      cout<<cars[i][j]<<" ";
    }

    cout<<"\n";
  }
}

void memoryAdress()
{
  int a=12;
  string name="Seid";

  cout<< "integer memory adress: "<<&a<< ", " <<"String memory adress: "<<&name;

}

void swap(string &x,string &y)
{
  string temp=x;
  y=x;
  x=temp;

  cout<<"The values succesfuly swapped!";
}

void printInfo(const string name,const int age) // the variables are just for read only (print)
{
  cout<< "My name is " << name << " I am " <<age <<" years old";
}

int recursionFact(int num)
{
  if (num>1){  //recursive case ( the recursion starts here )
    return num * recursionFact(num-1);
  }
  else  //base case ( the recursion stops here )
  {
    return 1;
  }
}


int main(void) {

}
