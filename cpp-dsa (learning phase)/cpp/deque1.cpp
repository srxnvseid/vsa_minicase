#include <bits/stdc++.h>
using namespace std;

int main()
{
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    deque <int> q1;

    for ( int i =3;i<=30;i+=2)
    {
        q1.push_back(i);
    }
    for ( int j =5;j<=60;j+=5)
        {
            q1.push_front(j);
        }

    for(auto element:q1)
    {
        cout<<element<<endl;
    }
}