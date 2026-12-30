package Prefix_Sum__Kadanes;

import java.util.Arrays;

// LC 303
public class Range_Sum_Query_Immutable {
    public static int[] Total_Sum(int[] arr){
        int[] total_Sum=new int[arr.length];
        int sum=0;
        for(int i=0;i<arr.length;i++){
           sum+=arr[i];
           total_Sum[i]=sum;
        }
        return total_Sum;
    }
    public static int Sum(int[] total_sum,int left, int right){
        if(left!=0)   return total_sum[right]-total_sum[left-1];
        else  return total_sum[right];
    }
    public static void main(String[] args) {
        int[] arr= {1,2,3,4,5,6,7,8,9,10};

        int[] total_sum=Total_Sum(arr);
        System.out.println(Arrays.toString(total_sum));

        System.out.println(Sum(total_sum, 0,2));
        
    }
}
