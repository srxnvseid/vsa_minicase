#include <bits/stdc++.h>
using namespace std;

int main()
{
    ios_base::sync_with_stdio(0);
    cin.tie(0);
    cout.tie(0);
    int t;
    int n = 3; // number of questions
    int p;
    int questions[n];
    cin >> t;

    for (int k = 1; k <= t; k++)
    {
        cin >> p;
        for (int i = 0; i < n; i++)
        {
            cin >> questions[i];
        }
        int min=questions[0];
        for (int j = 0; j < n; j++)
            {
                if (questions[j] < min)
                {
                    min = questions[j];
                }
            }
        int weak=p-min;
        cout<<weak<<endl;
        
    }
}