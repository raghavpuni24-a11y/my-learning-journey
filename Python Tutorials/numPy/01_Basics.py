import numpy as np; 
a = np.array([1,2,3])
print(a)
b= np.array([[1.2, 4.5, 56.9],[2.3,6.9,9.3]])
print(b)

# Dimension of the array 
print(a.ndim)
print(b.ndim)

# Shape - rows and columns
print(a.shape) # 3 columns
print(b.shape) # 2 rows and 3 columns

# dtype - states the data type of the elements and memory issued as per the data type
print(a.dtype) # int64
print(b.dtype)  # float64

# Explictly seting dtype 
c=np.array([1,2,3,4],dtype=np.float16)
print(c.dtype) # float16

# getsize
print(a.itemsize) # 8 bytes for 64 bittype, 4 for 32 and 2 for 16

# Total no. of elements
print(a.size) # 3

# total memory consumption in bytes
print(a.nbytes) # 3*8 = 24
print(b.nbytes) # 6*8 = 48 since floats occupy 6bytes of memory


