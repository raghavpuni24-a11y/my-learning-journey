import numpy as np
a=np.array([[1,2,3,4,5,6,7],[8,9,10,11,12,13,14]])
print(a)
print(a.shape)

print("===INDEXING===")
print(a[1,5]) # 13
print(a[1,-2]) # 13 -- Negative Indexing

print("=== Specific row ===")
print(a[0])  # OR
print(a[0, :]) # read as 0th index row and all the column elements

print("=== Specific ELements using slicing ===")
print(a[ :,:5]) # read as all rows and slice column elements upto 4th element(EXCLUDE 5TH ELEMENT)


