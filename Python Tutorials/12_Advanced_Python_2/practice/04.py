# max element in a  list
from functools import reduce
# using regular logic
l = [ 11,22,33,80,90,123,342,45]
def greatest1(l):
    maxx = l[0]
    for n in l:
        if n > maxx: 
            maxx=n
    return maxx
print(greatest1(l))
# or
print(max(l))
# USING REDUCE
def greatest2(a,b):
    if (a>b):
        return a
    return b
res = reduce(greatest2, l )
print(res)

    