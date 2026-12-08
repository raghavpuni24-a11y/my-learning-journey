import java.util.Scanner;

public class Prime_P {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();          // 12  [1,2]
        int m=11;
        boolean ans=false;

        while(!ans){
            boolean isPrime=true;
            boolean isPal=false;
            
            for(int i=2;i<=m/2;i++){
                if(m%i==0){
                    isPrime=false;
                }
            }
            int org=m;
            int rev=0;
            while(org>0){
                int digit=org%10;
                rev=rev*10+digit;
                org=org/10;
            }
            if(rev==m){
                  isPal=true;
            }
            if(isPrime && isPal){
                System.out.println(m);
                ans=true;
            }
            else m++;
        }
    }
}
