package Ques;

public class FibonacciSeries { // 0 1 1 2 3 5 8 13 21 ...
                               // 0 1 2 3 4 5 6  7  8 ....  -- index
         // if not mentioned to start from the index , then default starting index will be the 1st 1.
          // Print the nth term of the f series, using default starting index 1's value as 0
    static void fSeries(int n){
        int n1 =0,n2=1;
        for (int i=0;i<n;i++){

            System.out.print(n1+" ");
            // swap
            int n3=n1+n2;
            n1=n2;
            n2=n3;
       }
        // OR
//        if(n==1 || n==2 )
//            return n-1;
//        else
//            return fSeries(n-1)+ fSeries(n-2);//
    }
    public static void main(String[] args) {
        int n=15;  // output will be n+1 th term
       fSeries(n);
    }

}


