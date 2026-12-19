#include <bits/stdc++.h>
using namespace std;

int main()
{
    int n, m;
    cin >> n >> m;

    if (n > m)
    {
        cout << 0 << endl;
        return 0;
    }

    vector<long long> integers(n);
    for (int k = 0; k < n; k++)
        cin >> integers[k];

    long long multiply = 1 % m;

    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            multiply = multiply * (llabs(integers[i] - integers[j]) % m) % m;

    cout << multiply << endl;
}