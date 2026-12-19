using namespace std;
#include <bits/stdc++.h>

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    cin >> t;

    for (int tc = 0; tc < t; tc++) {
        int n, k;
        cin >> n >> k;
        string s;
        cin >> s;

        int c = 0;
        for (int i = 0; i < n; i += k) {
            bool zero = false;
            for (int j = 0; j < k; j++) {
                if (s[i + j] == '0') {
                    zero = true;
                    break;
                }
            }
            if (!zero) {
                c++;
            }
        }

        cout << c << "\n";
    }

    return 0;
}