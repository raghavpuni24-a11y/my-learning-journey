package Array.Questions;

import java.util.Scanner;

public class alternate_Numbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();      // size of array for this test case
        int first = sc.nextInt();  // read the FIRST number directly, don't store rest in array

        // ---- SWITCH A: assume position 0 is correct as-is ----
        int expectedA = first % 2; // switch starts at position 0's actual parity
        int countA = 0;            // no cost yet, since we're trusting position 0

        // ---- SWITCH B: assume position 0 needed fixing ----
        int expectedB = 1 - (first % 2); // switch starts OPPOSITE of position 0's actual parity
        int countB = 1;                   // pay 1 upfront, since we're "changing" position 0 conceptually

        // Now go through the REMAINING n-1 numbers one at a time
        for (int i = 1; i < n; i++) {
            int curr = sc.nextInt();   // read next number directly, don't need to store it anywhere
            int currParity = curr % 2; // is it odd(1) or even(0)?

            // flip both switches — position i always expects opposite of position i-1
            expectedA = 1 - expectedA;
            expectedB = 1 - expectedB;

            // check switch A: does actual parity match what A expects?
            if (currParity != expectedA) {
                countA++;    // mismatch, needs a change in this scenario
            }

            // check switch B: does actual parity match what B expects?
            if (currParity != expectedB) {
                countB++;
            }
        }

        // whichever scenario needed fewer changes is our answer
        System.out.println(Math.min(countA, countB));



    }
}
