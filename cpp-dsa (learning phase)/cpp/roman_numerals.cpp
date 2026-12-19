#include <bits/stdc++.h>

using namespace std;

int romanToInt(string& s) {
    unordered_map<char, int> roman = {
        {'I', 1}, {'V', 5}, {'X', 10}, {'L', 50},
        {'C', 100}, {'D', 500}, {'M', 1000}
    };
    
    int total = 0;
    int n = s.length(); // "X+V" // 0,1,2
      
    for (int i = 0; i < n; i++) {
        if (i + 1 < n && roman[s[i]] < roman[s[i + 1]]) {
            total =total- roman[s[i]];
        } else {
            total = total +roman[s[i]];
        }
    }
    return total;
}

string intToRoman(int num) { //1100
    vector<pair<int, string>> mapping = {
        {1000, "M"}, {900, "CM"}, {500, "D"}, {400, "CD"},
        {100, "C"}, {90, "XC"}, {50, "L"}, {40, "XL"},
        {10, "X"}, {9, "IX"}, {5, "V"}, {4, "IV"}, {1, "I"}
    };
    
    string result = "";
    for (auto& pair : mapping) {
        while (num >= pair.first) {
            result =result+ pair.second;
            num =num- pair.first;
        }
    }
    return result;
}

int main() {

    ios_base::sync_with_stdio(0);
    cin.tie(0);
    cout.tie(0);
    string roman;
    
    cin >> roman;
    
    int intRoman=romanToInt(roman);
    
    
    string romanSum = intToRoman(intRoman);
    cout<<romanSum;

    return 0;
}
