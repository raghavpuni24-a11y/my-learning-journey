package Sliding_Window;

public class _04_Min_Size_SubArray_Sum {
    public static void Min_SubArray_Sum(int[] nums,int target){
        int left=0, right=0, moves=0;
        int sum=0, temp_sum=0, size=0, temp_size=0;
        for(int i=0;i<nums.length;i++){
           temp_sum+=nums[i];
           if(temp_sum >=target){
               right=i;
               size=right-left+1;
               size=Math.min(size,temp_size);
               if (temp_sum == target) {
                    while(temp_sum>=target){
                        temp_sum-=nums[left];
                        left++;
                        right++;
                        if(temp_sum+nums[right] >=target){
                            
                        }
                    }
               }
               left=right+1;
               right++;

           }
        }
        
    }
    public static void main(String[] args) {

    }
}
              // 8    1 1 1 1 1 1 2 6  5 3 4 4