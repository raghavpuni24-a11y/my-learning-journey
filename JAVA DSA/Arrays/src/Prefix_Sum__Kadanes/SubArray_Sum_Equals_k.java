package Prefix_Sum__Kadanes;

public class SubArray_Sum_Equals_k {
    public static void main(String[] args) {
        int[] nums={1,2,1,4,3,2,1,4};
        int curr_sum=0, ans=0;
        int k= 3;
        int left=0;
        for (int i = 0; i < nums.length; i++) {
            if(curr_sum+nums[i] >k){
                curr_sum-=nums[left];
                left++;
            }
            curr_sum+=nums[i];
            if(curr_sum==k){
                ans++;
                curr_sum=0;
                System.out.println(nums[left]+" "+nums[i]);
                left++;
            }
            
        }
        System.out.println(ans);
    }
}
