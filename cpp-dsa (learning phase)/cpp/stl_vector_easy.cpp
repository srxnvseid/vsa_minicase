#include <algorithm>
#include <bits/stdc++.h>
#include <cstddef>
#include <ios>
using namespace std;

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);
  // task 1

  vector<int> v = {10, 15, 20, 25};
  cout << v[0] << endl; // element in vector
  int sum = 0;
  for (auto num : v) // sum of vector
  {
    sum += num;
  }
  cout << sum << endl;

  // task 2

  vector<int> v2 = {12, 7, 9, 14, 22, 31};
  cout << v2.size() << endl; // size of the vector

  v2.pop_back(); // remove the last element

  for (auto even : v2) {
    if (even % 2 == 0) {
      cout << even << endl;
    }
  }

  // task3

  vector<int> v3 = {14, 21, 5, 8, 33, 42, 19, 2};

  vector<int> even;
  vector<int> odd;

  even.reserve(10);
  odd.reserve(10);

  for (auto element : v3) {
    if (element % 2 == 0) {
      even.push_back(element);
      cout << "Evens: " << element << endl;
    } else {
      odd.push_back(element);
      cout << "Odds: " << element << endl;
    }
  }

  //task 4

  vector<int> numbers = {25, 10, 40, 20, 20, 20, 5};
  auto max= max_element(numbers.begin(),numbers.end()); // find max
  auto min= min_element(numbers.begin(),numbers.end()); // find min

  cout<<*max<<endl;

  sort(numbers.begin(),numbers.end());

  for(auto element : numbers)
  {
    cout<<element<<endl;

  }

  //task 5
  vector <int> nums={25, 10, 40, 20, 20, 20, 5};
  
  auto it =find(nums.begin(),nums.end(),25);

  if(it!=nums.end())
  {
    cout<<*it<<endl;

  }
  else{
    cout<<"could not find ;("<<endl;
  }

  // task 6

  vector <int> numbers2={4, 16, 22, 9, 30, 7};


  for(auto element : numbers2)
  {
    if(element%2==0)
    {
        auto it=find(numbers2.begin(),numbers2.end(),element);
        cout<<"The element:"<<*it<<", the index: "<<(it-numbers2.begin())<<endl;


    }
    else {
        auto it=find(numbers2.begin(),numbers2.end(),element);
        cout<<"The element:"<<*it<<", the index: "<<(it-numbers2.begin())<<endl;
    }
  }

  
}