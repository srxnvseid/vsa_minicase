#include <iostream>
using namespace std;

int main()
{
    int n, i, j, det, a[3][3];

    cin >> n;

    if (n == 2 || n == 3)
    {
        for (i = 0; i < n; i++)
        {
            for (j = 0; j < n; j++)
            {
                cin >> a[i][j];
            }
        }

        if (n == 2)
        {
            det = a[0][0] * a[1][1] - a[0][1] * a[1][0];
        }
        else
        {
            det = a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
                - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
                + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
        }

        cout << "Determinant: " << det << endl;
    }
    else
    {
        cout << "Olcu 2 ve ya 3 olmalidir" << endl;
    }

    return 0;
}
