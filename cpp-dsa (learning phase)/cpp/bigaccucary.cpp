#include <bits/stdc++.h>
#include <charconv>
#include <ios>
#include <string>
using namespace std;

int main()
{
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    cout.tie(0);

    int m,n,k;

    cin>>m;
    cin>>n;
    cin>>k;

    cout<<"0.";

    int eded;

    eded=m%n;

    for (int i=0;i<k;i++)
    {
        eded*=10;
        cout<<eded/n;
        eded=eded%n;
    }

}