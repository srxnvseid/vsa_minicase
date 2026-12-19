#include <bits/stdc++.h>
#include <ios>
using namespace std;

int main()
{
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    queue <string> tasks;

    tasks.push("System32");
    tasks.push("Discord");
    tasks.push("Youtube");

    cout<<"You have: "<<tasks.size()<<" tasks"<<endl;

    while(!tasks.empty())
    {
        string currentTask=tasks.front();
        cout<<"Executing: "<<currentTask<<endl;

        tasks.pop();
    }



}