#include <bits/stdc++.h>
#include <cstdlib>
#include <ios>
using namespace std;

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);
  int num;
  cin >> num;
  num=abs(num);
  if (num >= 10 && num <= 99) {
    int firstDigit = num / 10;
    int seconDigit = num % 10;

    cout << firstDigit << " " << seconDigit;
  } else {
    cout << "Enter two digit integer!";
  }
}