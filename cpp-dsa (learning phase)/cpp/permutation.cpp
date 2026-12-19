#include <algorithm>
#include <bits/stdc++.h>
#include <ios>
#include <iterator>
using namespace std;

// 3 1 - 1,2,3 aralarinda ferq 1 olmaqla duzmek 

int main()
{
    ios_base::sync_with_stdio(0);
    cin.tie(0);
    cout.tie(0);

    int n,k;
    int combCounter=0;

    cin>>n;
    cin>>k;

    int numbers[n];
    int counter=0;

    for (int i =1;i<=n;i++)
    {
        numbers[counter]=i;
        counter++;
    }

    for (int j=0;j<sizeof(numbers)/sizeof(numbers[0]);j++)
    {

        int indexbefore=j;
        int indexafter=j+1;

        if(numbers[indexafter-indexbefore]==k)
        {
            combCounter++;
        }
    }
    cout<<combCounter;
}