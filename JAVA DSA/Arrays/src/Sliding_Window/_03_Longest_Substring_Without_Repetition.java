package Sliding_Window;
// LC 3 : Given a string s, find the length of the longest substring without duplicate characters.
public class _03_Longest_Substring_Without_Repetition {
    public static int longest_Substring(String str){
        boolean[] seen=new boolean[128]; // one slot per ascii character -- indexed as per the ascii value of every
        // element
        int left=0,right=0;
        int maxlen=0,curr_len=0;
        for(char c:str.toCharArray()){
            if (!seen[c]){   // that character is unique -- we haven't seen it yet
                seen[c] =true;      // that char is seen now
                right++;
            }
            else{  // the char is duplicate or have seen before
                curr_len=right-left;   // len will cover the right+1 index where the duplicate is actually
                // located... so don't need to add+1 to it 
                while(seen[str.charAt(left)]) {   // here, I want to inc left pointer and check until I get to the
                    // index of the duplicate element that is char c
                    /*
                        It works because a char in Java is secretly a number.
                        If seen is a boolean[] (like boolean[128]), then str.charAt(left) gives back a char, say 'a'. Java quietly turns that char into its ASCII value when you use it as an array index, so:
                        seen['a']  →  seen[97]
                        The whole line is really asking whether seen[97] is true, meaning "is 'a' currently marked as being in my window?"
                     */
                    
                    if (str.charAt(left) == c) {
                        left++;
                        right++; // right will also increment to the next index ; as right index was of the duplicate
                        // element, so, its stats has been calculated and inc right by 1
                        break;
                    }
                    seen[str.charAt(left)] = false;    // the left indexed elements, up to the next index of the
                    // duplicate element, will be vanished as false and will be evaluated again
                    left++;
                }
            }
            maxlen=Math.max(curr_len,maxlen);
        }
        maxlen=Math.max(curr_len,maxlen);
        if(left==0){
            return right-left+1;
        }
        return maxlen;
    }
    
    public static void main(String[] args) {
        String str="eea";                           // bgacdefa
        System.out.println(longest_Substring(str));
    }
}
// scenario : we will make an arraylist seen that will store every unique character but before checking if its on the
// arraylist or not ,
// if condition:  if the char c is already in seen , we will take the maxleng of substring as left to current right
// -1 index, and will shift the left by +1 and as left is +1 now, the duplicate element will now be considered of the
// current right index not the previous left indexed char.....
