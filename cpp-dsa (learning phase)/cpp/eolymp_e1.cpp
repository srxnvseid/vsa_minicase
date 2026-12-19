#include <bits/stdc++.h>
#include <cmath>
#include <ios>
using namespace std;

int main (){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    long long x1,y1,r1,x2,y2,r2;
    cin>>x1;
    cin>>y1;
    cin>>r1;
    cin>>x2;
    cin>>y2;
    cin>>r2;

    long long d;
    d=(x2-x1)*(x2-x1)+(y2-y1)*(y2-y1);

    long long sum_r = (r1+r2)*(r1+r2);
    long long diff_r = (r1-r2)*(r1-r2);

    if (d==0 && r1==r2)
    {
        cout<<-1;
    }
    else if (d>sum_r || d<diff_r)
    {
        cout<<0;
    }
    else if (d==sum_r || d==diff_r)
    {
        cout<<1;
    }
    else if (diff_r<d && d<sum_r)
    {
        cout<<2;
    }
}