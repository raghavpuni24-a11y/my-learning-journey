package Sliding_Window;
// LC 209
public class _05_Minimum_SubArray_Target_Sum {
    public static void main(String[] args) {
        int[] arr={1,4,4};
        int target =4;

        int start=0, curr_sum=0;
        int min_length_so_far=0,  min_length=0;

        for(int i=0;i<arr.length;i++){
           curr_sum+=arr[i];

           while( (curr_sum - arr[start]) >=target ) {
               curr_sum -= arr[start];
               start++;
           }
            if(curr_sum>=target){
                min_length_so_far = i - start + 1;
            }

           if(min_length>min_length_so_far || min_length==0){
               min_length = min_length_so_far;
           }
        }

        System.out.println(min_length);
    }
}
