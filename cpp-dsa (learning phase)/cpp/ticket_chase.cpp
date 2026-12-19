#include <bits/stdc++.h>
#include <ios>
using namespace std;

int main() {
  ios_base::sync_with_stdio(0);
  cin.tie(0);
  cout.tie(0);

  int sernisin, pbilet_nomresi;

  cin >> sernisin;       // 5
  cin >> pbilet_nomresi; // 11

  int buraxilan = 0;
  int n = 0;

  for (int i = pbilet_nomresi + 1; i < pbilet_nomresi + sernisin; i++) {
    n = 0;
    for (int j = 1; j <= i; j++) {
      if (i % j == 0) {
        n++;
      }
    }
    if (n == 2) {
      buraxilan++;
      cout << buraxilan;
      return 0;
    }
  }
  if (buraxilan == 0) {
    cout << -1;
  } 
}