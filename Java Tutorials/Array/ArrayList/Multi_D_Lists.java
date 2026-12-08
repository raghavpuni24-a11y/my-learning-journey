package Array.ArrayList;

import java.util.ArrayList;
import java.util.Scanner;

public class Multi_D_Lists {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        ArrayList<ArrayList<Integer>> list = new ArrayList<>(3);    // here list is totally empty and needs to
        // instantiated first ( first define that sublists exist inside it )

        // Initialization  -- inz. the sub list/rows first    -- unlike Arrays where the subarrays get initialized
            // automatically
        for (int i = 0; i < 3; i++) {
            list.add(new ArrayList<>());     // -- define that 3(or whatever) sublists exist inside the parent 2d list
        }
        System.out.println("3 sublists added !");

        // Adding elements
        for (int i = 0; i < 3; i++) {    // no of sub lists / rows
            System.out.printf("Enter elements of %d row : \n", i);
            for (int j = 0; j < 3; j++) {   // 3 elements per sub list / row
                list.get(i).add(sc.nextInt());      // list.get(i) fetches the reference to the i-th row (sublist).
                // Then .add(sc.nextInt()) adds that scanned int into that specific row.   --  we can just write
                }
            }
        
        System.out.println(list);
        System.out.println(list.get(0));             // prints the first row
        System.out.println(list.get(0).get(1));      // prints the 2nd element of 1st sublist /row
        list.get(0).add(54);               // input at the last index of 1st row
        list.get(1).add(5);
        System.out.println(list);
        
    }
}
