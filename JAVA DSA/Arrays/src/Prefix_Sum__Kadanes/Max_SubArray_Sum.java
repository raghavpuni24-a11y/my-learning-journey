package Prefix_Sum__Kadanes;
 // Total subarrays : (n*(n+1))/2
public class Max_SubArray_Sum {
    public static void main(String[] args) {
        int[] nums = {1,-20,3,40,-50,80};

        int curr_sum=0;
        int max_sum=Integer.MIN_VALUE;
        for (int i = 0; i < nums.length; i++) {
            curr_sum+=nums[i];
            max_sum=Math.max(curr_sum,max_sum);

            if(curr_sum<0) curr_sum=0;
        }
        System.out.println(max_sum);
    }
}
