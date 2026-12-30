package Sliding_Window;
// LC 424
public class _06_Longest_Repeating_Character_Replacement {
    public static int Max_Len_Substring(String str, int k){
       int[] arr=new int[26];
       int max_freq=0, left=0, ans=0;
        for (int right = 0; right < str.length(); right++) {
            int curr = ++arr[str.charAt(right)-'A'];
            max_freq=Math.max(curr,max_freq);

            while((right-left+1)-max_freq > k){
                arr[str.charAt(left)-'A']--;
                left++;
            }

            ans=Math.max(ans,right-left+1);
        }

       return  ans;
    }
    public static void main(String[] args) {
        String str="AAAAA";
        System.out.println(Max_Len_Substring(str,1));
    }
}
