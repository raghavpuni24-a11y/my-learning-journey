package Sliding_Window;
// Given an array and a fixed window size k, find the max sum of any k contiguous elements( k=3 here ).

import java.util.Scanner;

public class _01_Max_Sum_SubArray {
    public static int Max_SubArr_Sum(int[] arr, int k){
        int windowSum=0;
        for (int i = 0; i < k; i++) {                   // for the 1st max of 1st windowSum set elements -- contains the sum of 1st k elements
            windowSum+=arr[i];
        }
        int max = windowSum;              // currently sum of first k elements is the maximum sum
        int left=0,right=k;
        while(right<arr.length) {      // since the 1st windowSum set is already covered and the
            // last permissible index for 'for' loop is (arr.length -1 )
            windowSum = windowSum - arr[left++] + arr[right++];
            if (windowSum > max) max = windowSum;
        }
        return max;
    }                                                                 
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int[] arr={2,1,5,1,3,2};
        System.out.println("Enter the window size : ");
        int k=sc.nextInt();
        System.out.println(Max_SubArr_Sum(arr,k));
    }
}
