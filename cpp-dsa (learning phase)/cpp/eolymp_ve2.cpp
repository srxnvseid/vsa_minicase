#include <bits/stdc++.h>
#include <ios>
using namespace std;

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);
  int number;

  cin >> number;
  int counter = 0;

  if (number > 0) {
    while (number > 0) {
      number = number / 10; // 123
      counter++;
    }
  } else {
    cout << "enter positive number!";
  }

  cout << counter;
  return 0;
}