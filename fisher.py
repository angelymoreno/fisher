import scipy.stats as stats

# Datos de fertilizantes

A = [45,47,46,48]
B = [52,50,53,51]
C = [60,59,61,62]
D = [65,67,66,68]

# ANOVA

F, p = stats.f_oneway(A,B,C,D)

print("================================")
print("ANOVA - F de Fisher")
print("================================")

print("F Calculada:", round(F,2))

print("Valor p:", p)

Fcritica = 3.49

if F > Fcritica:

    print("Se rechaza H0")

    print("Sí existen diferencias significativas")

else:

    print("No existen diferencias significativas")