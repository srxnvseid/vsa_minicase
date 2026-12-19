#include <bits/stdc++.h>
#include <climits>
#include <ios>
#include <iterator>
using namespace std;

int main()
{
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
   
    int N;
    cin>>N;
    
    int n_digit=N;
    int number;
    int digit;
    int multiply=1;
    int sum=0;
    int bound=pow(10,n_digit-1);
    int min_num=pow(10,n_digit-1);
    int counter=0;
    int original_number;
    if (N>=1 && N<=10)
    {
        for (int iteration=pow(10,n_digit)-1;iteration>=bound;--iteration)
        {
            number=iteration;
            original_number=iteration;

            while(number>0)
            {
                digit=number%10; // reqemleri ayirmaq
                
                //reqemlerinin cemi ve hasili
                multiply=digit*multiply;
                sum=sum+digit;

                number=number/10; // ededi qisaltmaq
            }
            if(multiply==sum)
            {
                counter++;
                if(original_number<min_num)
                {
                    min_num=original_number;
                }


            }
            sum=0;
            multiply=1;

        }
        cout<<counter<<" "<<min_num<<endl;
    }
    else {
        cout<<"it is more than 10";
    }

}