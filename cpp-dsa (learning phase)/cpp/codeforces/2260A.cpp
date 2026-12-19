#include <bits/stdc++.h>
using namespace std;

int main()
{
   
    int n;
    int t;
    cin >> t;

    for (int l = 0; l < t; l++)
    {
        cin >> n;
        int questions[n];
        int zero_counter = 0;

        for (int i = 0; i < n; i++)
        {
            cin >> questions[i];
        }
        for (int j = 0; j < n; j++)
        {
            if (questions[j] == 0)
            {
                zero_counter++;
            }
        }

        if (zero_counter < 2)
        {
            cout << -1 << endl;
        }
        else if (questions[0] == 0 && questions[n - 1] == 0)
        {
            cout << 0 << endl;
        }
        else if (questions[0] == 0 && questions[n - 1] == 1)
        {
            cout << 1 << endl;
        }
        else if (questions[0] == 1 && questions[n - 1] == 0)
        {
            cout << 1 << endl;
        }
        else if (questions[0] == 1 && questions[n - 1] == 1)
        {
            cout << 2 << endl;
        }
    }
}