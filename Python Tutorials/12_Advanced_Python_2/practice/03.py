n=int(input("Enter no. of input: "))
tocheck = [(int(input(f"Enter number {i} : "))) for i in range(1,n+1)]

# by list comp
checked = [tocheck[i] for i in range(n) if tocheck[i]%2==0 ]
print(checked)

# using filter
def condn(a):
    if(a % 2 ==0):
        return True
    return False
res=list(filter(condn,tocheck))
print(res)


