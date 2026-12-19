#include <iostream>
using namespace std;

int main()
{
    int n, m, i, j, a[10][10], t[10][10];

    cin >> n >> m;

    for (i = 0; i < n; i++)
    {
        for (j = 0; j < m; j++)
        {
            cin >> a[i][j];
        }
    }

    for (i = 0; i < n; i++)
    {
        for (j = 0; j < m; j++)
        {
            t[j][i] = a[i][j];
        }
    }

    cout << "Transpoze matris:" << endl;
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < n; j++)
        {
            cout << t[i][j] << " ";
        }
        cout << endl;
    }

    return 0;
}
