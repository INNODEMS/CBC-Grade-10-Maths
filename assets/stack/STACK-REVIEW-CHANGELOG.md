# Grade 10 STACK question bank: review changelog

Paths are relative to `assets/stack/top/`. *Fixed* lists every edit made to an existing question (several notes for one file are separate edits). *New* lists the questions written for the review and the lesson file and Key Takeaway each one is placed after.

## Real Numbers

### Fixed or rewritten (8 questions)

- `1-0-Numbers-Algebra/Real-Numbers/Classifying-real-numbers-as-rational-and-irrational-in-different/Classifying-given-numbers-as-irrational.xml`
  - partial credit node rebuilt (was SubstEquiv on the choice list, which gave meaningless marks); feedback names the wrongly ticked numbers
- `1-0-Numbers-Algebra/Real-Numbers/Classifying-real-numbers-as-rational-and-irrational-in-different/Classifying-rational-numbers-given-a-list-of-real-numbers.xml`
  - partial credit node rebuilt (was SubstEquiv on the choice list, which gave meaningless marks); feedback names the wrongly ticked numbers
- `1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-real-numbers-using-division/Finding-the-value-of-a-number-given-a-reciprocal.xml`
  - garbled feedback rewritten; answer format stated
- `1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-real-numbers-using-division/Finding-the-value-of-unknown-number-given-the-sum-of-the-number-.xml`
  - n reduced to 2-9 so learners can spot the number without quadratics (not yet taught); both orders accepted (order-swapped correct answers were marked wrong); solution no longer uses the quadratic formula; 2 qtests added
- `1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-real-numbers-using-division/Using-division-to-find-reciprocal-of-the-given-numbers.xml`
  - added the precision required by the 0.001 tolerance; excluded 1 and -1 (their reciprocal equals the number, which triggered the 'did not divide' feedback)
- `1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-using-a-calculator/Finding-reciprocals-of-rational-and-irrational-numbers-using-a-c.xml`
  - render-breaking feedback '{@a@\)' fixed; feedback no longer tells students pi = 22/7; exact-match tests replaced by NumAbsolute 0.00011 so 4 d.p. answers (including part c, which needed an exact fraction) pass
- `1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-using-a-calculator/Using-a-calculator-to-find-the-reciprocal-of-a-number.xml`
  - b could be a division by zero (b_dec = 0) or huge; now 1.001-99.999. Exact float match replaced by NumAbsolute 0.00011 so any correctly rounded 4 d.p. answer passes
- `1-0-Numbers-Algebra/Real-Numbers/Using-reciprocals-of-real-numbers-in-mathematical-computations/Application-of-reciprocals-given-the-number-of-hours-2-pipes-tak.xml`
  - time in part (d) now accepted as a decimal (e.g. 2.4 hours), not only 12/5

### New (20 questions)

- Even and odd results of sums and products (`1-0-Numbers-Algebra/Real-Numbers/Classifying-whole-numbers-as-odd,-even,-prime-and-composite-in-d/Even-and-odd-results-of-sums-and-products.xml`, after `numbers-and-algebra/real-numbers/subsubsec-even-and-odd-numbers.ptx#auto_tr8heo0c`)
- Three consecutive odd numbers with a given sum (`1-0-Numbers-Algebra/Real-Numbers/Classifying-whole-numbers-as-odd,-even,-prime-and-composite-in-d/Consecutive-odd-numbers-with-a-given-sum.xml`, after `numbers-and-algebra/real-numbers/subsubsec-even-and-odd-numbers.ptx#auto_tr8heo0c`)
- Writing a number in the form 2k or 2k + 1 (`1-0-Numbers-Algebra/Real-Numbers/Classifying-whole-numbers-as-odd,-even,-prime-and-composite-in-d/Writing-a-number-in-the-form-2k-or-2k-plus-1.xml`, after `numbers-and-algebra/real-numbers/subsubsec-even-and-odd-numbers.ptx#auto_tr8heo0c`)
- Counting the prime numbers in a range (`1-0-Numbers-Algebra/Real-Numbers/Classifying-whole-numbers-as-odd,-even,-prime-and-composite-in-d/Counting-primes-in-a-range.xml`, after `numbers-and-algebra/real-numbers/subsubsec-prime-and-composite-numbers.ptx#auto_eje8wr2t`)
- Identifying the prime number among numbers that look prime (`1-0-Numbers-Algebra/Real-Numbers/Classifying-whole-numbers-as-odd,-even,-prime-and-composite-in-d/Identifying-the-prime-number-among-look-alikes.xml`, after `numbers-and-algebra/real-numbers/subsubsec-prime-and-composite-numbers.ptx#auto_eje8wr2t`)
- Prime factors of a composite number (`1-0-Numbers-Algebra/Real-Numbers/Classifying-whole-numbers-as-odd,-even,-prime-and-composite-in-d/Prime-factors-of-a-composite-number.xml`, after `numbers-and-algebra/real-numbers/subsubsec-prime-and-composite-numbers.ptx#auto_eje8wr2t`)
- Converting a recurring decimal to a fraction (`1-0-Numbers-Algebra/Real-Numbers/Classifying-real-numbers-as-rational-and-irrational-in-different/Converting-a-recurring-decimal-to-a-fraction.xml`, after `numbers-and-algebra/real-numbers/subsubsec-rational-and-irrational-numbers.ptx#auto_e5yogma2`)
- Deciding whether square roots are rational or irrational (`1-0-Numbers-Algebra/Real-Numbers/Classifying-real-numbers-as-rational-and-irrational-in-different/Rational-or-irrational-square-roots.xml`, after `numbers-and-algebra/real-numbers/subsubsec-rational-and-irrational-numbers.ptx#auto_e5yogma2`)
- Finding a rational number between two given numbers (`1-0-Numbers-Algebra/Real-Numbers/Classifying-real-numbers-as-rational-and-irrational-in-different/Finding-a-rational-number-between-two-numbers.xml`, after `numbers-and-algebra/real-numbers/subsubsec-rational-and-irrational-numbers.ptx#auto_e5yogma2`)
- A number multiplied by its reciprocal (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-real-numbers-using-division/Number-times-its-reciprocal.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-division.ptx#auto_r8r9q1nz`)
- Reciprocal of a mixed number (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-real-numbers-using-division/Reciprocal-of-a-mixed-number.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-division.ptx#auto_r8r9q1nz`)
- Dividing by a decimal using reciprocal tables (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-numbers-using-mathematical-tables/Dividing-using-reciprocal-tables.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-tables-and-calculators.ptx#auto_akvk1xem`)
- Reciprocal of a number greater than 10 using tables (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-numbers-using-mathematical-tables/Reciprocal-of-a-number-greater-than-10-using-tables.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-tables-and-calculators.ptx#auto_akvk1xem`)
- Reciprocal of a number less than 1 using tables (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-of-numbers-using-mathematical-tables/Reciprocal-of-a-number-less-than-1-using-tables.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-tables-and-calculators.ptx#auto_akvk1xem`)
- Reciprocal of a number in standard form using a calculator (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-using-a-calculator/Reciprocal-of-a-number-in-standard-form.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-tables-and-calculators.ptx#auto_n7wut89d`)
- Reciprocal of a sum using a calculator (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-using-a-calculator/Reciprocal-of-a-sum-using-a-calculator.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-tables-and-calculators.ptx#auto_n7wut89d`)
- Sum of two reciprocals using a calculator (`1-0-Numbers-Algebra/Real-Numbers/Finding-reciprocals-using-a-calculator/Sum-of-two-reciprocals-using-a-calculator.xml`, after `numbers-and-algebra/real-numbers/subsubsec-reciprocals-using-tables-and-calculators.ptx#auto_n7wut89d`)
- Resistors in parallel using reciprocals (`1-0-Numbers-Algebra/Real-Numbers/Using-reciprocals-of-real-numbers-in-mathematical-computations/Resistors-in-parallel-using-reciprocals.xml`, after `numbers-and-algebra/real-numbers/subsubsec-using-reciprocals.ptx#auto_shbolqtx`)
- Sharing work using reciprocals (`1-0-Numbers-Algebra/Real-Numbers/Using-reciprocals-of-real-numbers-in-mathematical-computations/Sharing-work-using-reciprocals.xml`, after `numbers-and-algebra/real-numbers/subsubsec-using-reciprocals.ptx#auto_shbolqtx`)
- Solving equations using reciprocals (`1-0-Numbers-Algebra/Real-Numbers/Using-reciprocals-of-real-numbers-in-mathematical-computations/Solving-equations-using-reciprocals.xml`, after `numbers-and-algebra/real-numbers/subsubsec-using-reciprocals.ptx#auto_shbolqtx`)

## Indices and Logarithms

### Fixed or rewritten (20 questions)

- `1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Applications-of-Indices-in-Real-Life-situations/Application-of-indices-in-compound-growth.xml`
  - decimals were forbidden although the answer is money; growth factor showed as a fraction (e.g. 21/20); answer now to the nearest shilling with NumAbsolute 0.51; double-escaped HTML fixed
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Applications-of-Indices-in-Real-Life-situations/Presenting-Population-growth-model-using-indices.xml`
  - REWRITTEN: growth factor was a fraction like 105/97, the text showed a variable name (g3), decimals were forbidden and a mistake variable was undefined; rebuilt with a % growth rate and a whole-number answer, with feedback for simple (linear) growth and an off-by-one power
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Expressing-Numbers-in-Index-Form/Expressing-a-whole-numbers-in-index-form.xml`
  - qtest expected the wrong final answer note; question marks correctly
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Expressing-Numbers-in-Index-Form/Expressing-cube-power-results-in-index-form.xml`
  - typing the plain number (e.g. 125) scored full marks although index form was asked; now index form is required and the plain value gets its own feedback
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Laws-of-Indices/Applying-mixed-laws-of-indices.xml`
  - checked: logic correct
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Applying-negative-index-laws-to-simplify-expressions.xml`
  - double-escaped HTML in feedback fixed
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Antilogarithms/Subsubsection-1-2-2-3-Antilogarithms-https-innodems-github-i.xml`
  - REWRITTEN: duplicated 'Finding a number using antilogarithms' (both asked for 10^n with a whole number n); now practises the antilogarithm of a decimal logarithm, as the lesson teaches
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Applying-Logarithms-to-Powers-and-Roots/Adding-logarithms-for-mixed-power-and-root.xml`
  - base 10 removed: Maxima's log is the natural log, so the correct answer for base 10 (a plain number) was marked wrong; text now asks for log of the expression (it asked to write the number itself 'in terms of log')
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Applying-Logarithms-to-Powers-and-Roots/Applying-logarithms-to-a-power.xml`
  - base 10 removed: Maxima's log is the natural log, so the correct answer for base 10 (a plain number) was marked wrong; text now asks for log of the expression (it asked to write the number itself 'in terms of log')
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Applying-Logarithms-to-Powers-and-Roots/Applying-logarithms-to-roots.xml`
  - base 10 removed: Maxima's log is the natural log, so the correct answer for base 10 (a plain number) was marked wrong; text now asks for log of the expression (it asked to write the number itself 'in terms of log')
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Determining-Common-Logarithms-Using-Mathematical-Tables-and-Calc/Determining-common-logarithms-using-a-calculator.xml`
  - REWRITTEN: the teacher answer used log10(), which Maxima does not have, so the question had no valid answer; numbers were only 10, 100, 1000; rebuilt with decimals (including below 1) answered to 4 d.p., with feedback for using ln
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-in-Real-Life/Comparing-earthquake-magnitudes-using-logarithms.xml`
  - qtest typed the ratio into part (a) and left part (b) empty; replaced with correct tests
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Compute-logs-base-10.xml`
  - part (c) answer is a fraction such as 4/5 but decimals (0.8) were forbidden
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Expressing-an-exponential-number-in-logarithmic-form.xml`
  - REWRITTEN: the answer was checked with AlgEquiv against log(N)/log(a), so typing just the number (e.g. 5) scored full marks and the log form was never checked; now base, number and value are entered in separate boxes
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Rewrite-a-complex-exponential-relationship-into-logarithmic-form.xml`
  - REWRITTEN: was a near-duplicate of the index-to-log question (same check, same weakness: the plain number scored full marks); now practises the reverse direction, log form to index form, including negative powers of 10
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Multiplying-and-Dividing-Logarithms/Multiplication-using-logarithm-tables.xml`
  - the input's model answer pointed to itself (tans=ans1) so the question could not show a correct answer; NumSigFigs replaced by a 1.2% tolerance (four-figure tables can differ in the third figure); qtests added
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Using-Logarithms-with-Standard-Form/Using-logarithms-to-find-the-power-part-of-standard-form.xml`
  - REWRITTEN: the answer was checked with AlgEquiv against the number itself, so retyping the number shown scored full marks and logarithms were never used; rebuilt so learners read A and B from a given logarithm (including negative powers)
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Using-Logarithms-with-Standard-Form/Using-logarithms-with-standard-form.xml`
  - the 'you gave the whole logarithm' check compared against a non-numeric value, so that feedback never appeared; now compares against the 4 d.p. logarithm
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Using-logarithms-to-compute-Products-and-Ratios/Using-logarithms-to-compute-a-product.xml`
  - exact float match on a 3 d.p. answer replaced by NumAbsolute 0.0011, so a correctly rounded answer always passes
- `1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Using-logarithms-to-compute-Products-and-Ratios/Using-logarithms-to-compute-a-ratio.xml`
  - exact float match on a 3 d.p. answer replaced by NumAbsolute 0.0011, so a correctly rounded answer always passes

### New (41 questions)

- Antilogarithm of a logarithm with a negative characteristic (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Antilogarithms/Antilogarithm-with-a-negative-characteristic.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-antilogarithms.ptx#auto_8rleg62c`)
- Antilogarithm of a negative logarithm (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Antilogarithms/Antilogarithm-of-a-negative-logarithm.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-antilogarithms.ptx#auto_8rleg62c`)
- Using an antilogarithm to find a quantity (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Antilogarithms/Antilogarithm-in-a-growth-context.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-antilogarithms.ptx#auto_8rleg62c`)
- Logarithm of a number greater than 10 using standard form (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Determining-Common-Logarithms-Using-Mathematical-Tables-and-Calc/Logarithm-of-a-number-greater-than-ten.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-finding-logarithms-using-tables-and-calculators.ptx#auto_03uxnt0p`)
- Logarithm of a number less than 1 in bar notation (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Determining-Common-Logarithms-Using-Mathematical-Tables-and-Calc/Logarithm-of-a-number-less-than-one-in-bar-notation.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-finding-logarithms-using-tables-and-calculators.ptx#auto_03uxnt0p`)
- Reading a four-figure log table with the mean difference (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Determining-Common-Logarithms-Using-Mathematical-Tables-and-Calc/Reading-a-four-figure-log-table-with-mean-difference.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-finding-logarithms-using-tables-and-calculators.ptx#auto_03uxnt0p`)
- Bacteria doubling using indices (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Applications-of-Indices-in-Real-Life-situations/Bacteria-doubling-using-indices.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-indices-in-real-life.ptx#auto_y6uny2kc`)
- Depreciation of a motorbike using indices (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Applications-of-Indices-in-Real-Life-situations/Depreciation-of-a-motorbike-using-indices.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-indices-in-real-life.ptx#auto_y6uny2kc`)
- Finding the number of rounds using indices (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Applications-of-Indices-in-Real-Life-situations/Number-of-rounds-to-reach-a-total.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-indices-in-real-life.ptx#auto_y6uny2kc`)
- Base, index and value of a power (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Expressing-Numbers-in-Index-Form/Base-and-index-of-a-power.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-indices.ptx#auto_8wpj0oiu`)
- Evaluating a number in index form (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Expressing-Numbers-in-Index-Form/Evaluating-a-power.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-indices.ptx#auto_8wpj0oiu`)
- Writing repeated factors in index form (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Expressing-Numbers-in-Index-Form/Writing-repeated-factors-in-index-form.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-indices.ptx#auto_8wpj0oiu`)
- Common logarithms of powers of ten (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Common-logarithms-of-powers-of-ten.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-logarithms.ptx#auto_a4gtxkpa`)
- Finding the base of a logarithm (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Finding-the-base-of-a-logarithm.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-logarithms.ptx#auto_a4gtxkpa`)
- Finding the number from a logarithm statement (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Solving-for-the-number-in-a-log-statement.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-logarithms.ptx#auto_a4gtxkpa`)
- Logarithm of 1 and logarithm of the base (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Logarithm-of-one-and-of-the-base.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-logarithms.ptx#auto_a4gtxkpa`)
- Logarithm of a fraction (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-notation/Logarithm-of-a-fraction.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-introduction-to-logarithms.ptx#auto_a4gtxkpa`)
- Power of a product with a coefficient (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Laws-of-Indices/Power-of-a-product-with-a-coefficient.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-laws-of-indices.ptx#ins-laws-of-indices`)
- Comparing sound intensities using decibels (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-in-Real-Life/Comparing-sound-intensities-in-decibels.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-in-real-life.ptx#auto_kyrwgzx5`)
- Years for savings to double using logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-in-Real-Life/Years-to-double-savings-using-logarithms.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-in-real-life.ptx#auto_kyrwgzx5`)
- pH of a solution from its hydrogen ion concentration (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-in-Real-Life/pH-from-a-decimal-concentration.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-in-real-life.ptx#auto_kyrwgzx5`)
- Cube root using logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Applying-Logarithms-to-Powers-and-Roots/Cube-root-using-logarithms.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-powers-and-roots.ptx#auto_225lo0b4`)
- Evaluating a power using logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Applying-Logarithms-to-Powers-and-Roots/Evaluating-a-power-using-logarithms.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-powers-and-roots.ptx#auto_225lo0b4`)
- Evaluating a difference of logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Difference-of-logs-as-a-single-value.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Evaluating a sum of logarithms as a single logarithm (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Single-logarithm-of-a-sum-of-logs.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Finding a logarithm using the quotient law (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Log-of-5-from-log-of-2.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Logarithm of a fraction less than 1 using the quotient law (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Log-of-a-fraction-less-than-one.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Logarithm of a product from known logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Log-of-a-product-from-known-logs.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Logarithm of a product with a power from known logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Log-of-a-power-product-from-known-logs.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Logarithm of a ratio from known logarithms (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Log-of-a-ratio-from-known-logs.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Using the product and quotient laws together (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Logarithms-of-Products-and-Ratios/Mixed-product-and-quotient-law.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-logarithms-of-products-and-ratios.ptx#auto_x9229kmv`)
- Using logarithms to evaluate a product divided by a number (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Using-logarithms-to-compute-Products-and-Ratios/Using-logarithms-to-compute-a-product-and-quotient.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-using-logarithms-to-compute-products-and-ratios.ptx#ins-multiplicative-log-laws`)
- Using logarithms to evaluate the square root of a product (`1-0-Numbers-Algebra/Indices-and-Logarithms/Logarithms/Using-logarithms-to-compute-Products-and-Ratios/Using-logarithms-to-compute-a-square-root-of-a-product.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-using-logarithms-to-compute-products-and-ratios.ptx#ins-multiplicative-log-laws`)
- Evaluating a negative power (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Evaluating-a-negative-power.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Evaluating expressions with zero indices (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Sum-of-zero-powers.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Negative power of a fraction (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Negative-power-of-a-fraction.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Negative powers of ten as decimals (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Negative-powers-of-ten-as-decimals.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Showing that the zero index gives 1 (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Why-a-power-divided-by-itself-is-one.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Solving an index equation using the zero index (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Solving-an-index-equation-with-a-zero-index.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Writing a reciprocal using a negative index (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Writing-a-reciprocal-using-a-negative-index.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)
- Zero index with and without brackets (`1-0-Numbers-Algebra/Indices-and-Logarithms/Indices/Zero-and-Negative-Indices/Zero-index-coefficient-trap.xml`, after `numbers-and-algebra/indices-and-logarithms/subsubsec-zero-and-negative-indices.ptx#ins-negative-index`)

## Quadratic Expressions and Equations I

### Fixed or rewritten (16 questions)

- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Apply-quadratic-identities-in-numerical-cases/Quadratic-Identities---Area-Model-for-Numerical-Squares.xml`
  - DELETED: exact duplicate of Quadratic-Identities-in-Numerical-Cases/Quadratic-Identities---Area-Model-for-Numerical-Squares.xml (same variables, diagram and PRTs; not used in the book; had no tests)
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Non-Monic-Quadratics/Factorising-a-non-monic-quadratic-expression.xml`
  - b and a could share a factor (e.g. 4x+2), so the 'correct' answer was not fully factorised and a learner's fully factorised answer, e.g. 2(2x+1)(x+3), was marked wrong; now gcd(a,b)=1 and the check is FacForm (any order of factors accepted)
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Non-Monic-Quadratics/Factorising-a-non-monic-quadratic-with-negative-terms.xml`
  - b and a could share a factor (e.g. 4x+2), so the 'correct' answer was not fully factorised and a learner's fully factorised answer, e.g. 2(2x+1)(x+3), was marked wrong; now gcd(a,b)=1 and the check is FacForm (any order of factors accepted)
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Formation-of-Quadratic-Equations/Forming-a-quadratic-equation-by-factorisation.xml`
  - REWRITTEN: the old task ('form a quadratic equation using the factorisation method' from an expression) did not form an equation from information; rewritten to form an equation from given roots, as the lesson teaches; any non-zero multiple is accepted, with feedback for sign errors and for a missing '= 0'
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Quadratic-Equations-in-Real-Life/3-2-3-4-Completing-the-square-in-practice.xml`
  - REWRITTEN: was a fixed (non-random) profit problem solved by completing the square, which is not in the Grade 10 strand; replaced with a randomised path-around-a-garden problem solved by factorising, rejecting the negative root
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Quadratic-Equations-in-Real-Life/Quadratic-equation-from-school-fundraising-ticket-sales.xml`
  - the 'forgot = 0' feedback was attached to the wrong comparison (sqrt of the total), so it could never appear
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Quadratic-Equations-in-Real-Life/Quadratic-equation-from-stacking-classroom-chairs.xml`
  - asked for standard form but accepted 2x^2 - bx = T (any equivalent rearrangement); now one side must be 0 and the other expanded; a qtest expected a different (equally valid) feedback node
  - qtests rebuilt (penalties were stale)
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Solving-Quadratic-Equations/3-2-2-2-Solve-the-quadratic-equation-(integer-roots).xml`
  - qtests replaced: the old wrong-answer test expected a stale answer note
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Solving-Quadratic-Equations/3-2-2-3-Solve-the-quadratic-equation-(rationals).xml`
  - qtests replaced: the old wrong-answer test expected a stale answer note
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Solving-Quadratic-Equations/Solving-a-quadratic-equation-after-rearranging.xml`
  - the 'you added the roots' feedback compared against the correct root, so a correct answer could never reach it and a learner who added the roots got no feedback
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Forming-a-quadratic-expression-from-the-area-of-a-rectangle.xml`
  - part (a) had a PRT but no answer box, so it could never be answered; box added; its second node repeated the first test
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Difference-of-Squares/Factorising-a-difference-of-Two-Squares.xml`
  - feedback wording ('perfect square identities') corrected; numbers kept to 2-15
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Difference-of-Squares/Factorising-a-quadratic-expression-using-the-difference-of-squar.xml`
  - a and b could share a factor (e.g. 16x^2-36), making the model answer (4x-6)(4x+6) not fully factorised so 4(2x-3)(2x+3) was marked wrong; now gcd(a,b)=1, smaller numbers, FacForm check
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Forming-Quadratics-by-Multiplying/Multiplying-two-binnomials.xml`
  - AlgEquiv accepted the unexpanded product, although the question asks for the fully expanded form; now EqualComAss with feedback for an unexpanded answer; typo 'binnomials' in the title
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Perfect-Squares/Recognising-a-perfect-square-trinomial.xml`
  - feedback for a missing square wrongly said 'check the sign'; worked solution always said the middle term matched -2ax, also for positive middle terms
- `1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Quadratic-Identities-in-Numerical-Cases/Evaluating-a-numerical-square-using-a-quadratic-identity.xml`
  - no qtests (added); broken HTML '/p>' in feedback fixed

### New (31 questions)

- Evaluating a difference of two squares mentally (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Difference-of-Squares/Evaluating-using-difference-of-squares.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-difference-of-squares.ptx#auto_y2jl42s7`)
- Factorising a difference of squares after taking out a common factor (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Difference-of-Squares/Difference-of-squares-with-a-common-factor.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-difference-of-squares.ptx#auto_y2jl42s7`)
- Factorising a difference of squares in two variables (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Difference-of-Squares/Difference-of-squares-in-two-variables.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-difference-of-squares.ptx#auto_y2jl42s7`)
- Choosing the pair of numbers for a monic quadratic (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Monic-Quadratics/Finding-the-pair-that-multiplies-and-adds.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-factorising-monic-quadratics.ptx#auto_spxpo0sp`)
- Factorising a monic quadratic in another variable (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Monic-Quadratics/Factorising-a-monic-quadratic-in-t.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-factorising-monic-quadratics.ptx#auto_spxpo0sp`)
- Factorising a monic quadratic with a negative constant (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Monic-Quadratics/Factorising-a-monic-quadratic-with-mixed-signs.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-factorising-monic-quadratics.ptx#auto_spxpo0sp`)
- Factorising a non-monic quadratic with a positive constant and negative middle term (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Non-Monic-Quadratics/Factorising-a-non-monic-quadratic-with-two-negative-roots.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-factorising-non-monic-quadratics.ptx#auto_qu5drcoq`)
- Factorising a quadratic with a common factor first (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Non-Monic-Quadratics/Factorising-a-non-monic-quadratic-with-a-common-factor.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-factorising-non-monic-quadratics.ptx#auto_qu5drcoq`)
- The ac method for a non-monic quadratic (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Factorising-Quadratics/Factorising-Non-Monic-Quadratics/Product-and-sum-for-a-non-monic-quadratic.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-factorising-non-monic-quadratics.ptx#auto_qu5drcoq`)
- Forming a quadratic equation from a number problem (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Formation-of-Quadratic-Equations/Forming-an-equation-from-a-number-problem.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-formation-of-quadratic-equations.ptx#auto_5qy96168`)
- Forming a quadratic equation from the area of a rectangle (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Formation-of-Quadratic-Equations/Forming-an-equation-from-the-area-of-a-rectangle.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-formation-of-quadratic-equations.ptx#auto_5qy96168`)
- Forming a quadratic equation with a fractional root (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Formation-of-Quadratic-Equations/Forming-a-quadratic-equation-with-a-fractional-root.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-formation-of-quadratic-equations.ptx#auto_5qy96168`)
- Area of a rectangle with algebraic sides (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Area-of-a-rectangle-with-expressions.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Expanding a number times two brackets (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Expanding-a-constant-times-two-brackets.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Expanding brackets with the number first (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Expanding-brackets-written-in-reverse-order.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Expanding two brackets with coefficients of x (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Expanding-two-brackets-with-coefficients.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Expanding two brackets with mixed signs (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Expanding-brackets-with-mixed-signs.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Expanding two brackets with negative terms (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Expanding-two-brackets-with-negative-terms.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Finding the coefficients of an expanded product (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Coefficients-of-an-expanded-product.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Multiplying a bracket by a term in x (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Expanding-a-single-term-times-a-bracket.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Simplifying the difference of two products (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-by-Multiplying-1/Difference-of-two-products.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-by-multiplying-1.ptx#auto_aofp4x1q`)
- Area of a photograph with a border (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-in-Real-Life/Area-of-a-photo-with-a-border.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-in-real-life.ptx#auto_873gti79`)
- Area of a rectangular plot with algebraic sides (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-in-Real-Life/Area-of-a-plot-with-algebraic-sides.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-in-real-life.ptx#auto_873gti79`)
- Product of two consecutive even numbers (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Expressions/Forming-Quadratic-Expressions-in-Real-Life/Product-of-consecutive-even-numbers.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-forming-quadratic-expressions-in-real-life.ptx#auto_873gti79`)
- Expanding a perfect square with a coefficient (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Perfect-Squares/Expanding-a-perfect-square-with-a-coefficient.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-perfect-squares.ptx#auto_cfkqpai9`)
- Factorising a perfect square with a coefficient (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Perfect-Squares/Factorising-a-perfect-square-with-a-coefficient.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-perfect-squares.ptx#auto_cfkqpai9`)
- Finding the missing term of a perfect square (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Perfect-Squares/Completing-a-perfect-square-trinomial.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-perfect-squares.ptx#auto_cfkqpai9`)
- Two consecutive integers with a given product (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Quadratic-Equations-in-Real-Life/Consecutive-integers-with-a-given-product.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-quadratic-equations-in-real-life.ptx#auto_8sexjdmy`)
- Width of a rectangular plot from its area (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Equations/Quadratic-Equations-in-Real-Life/Width-of-a-rectangular-plot-from-its-area.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-quadratic-equations-in-real-life.ptx#auto_8sexjdmy`)
- Multiplying numbers either side of a round number (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Quadratic-Identities-in-Numerical-Cases/Product-near-a-round-number.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-quadratic-identities-in-numerical-cases.ptx#auto_z7pel3ud`)
- Squaring a number just below a round number (`1-0-Numbers-Algebra/Quadratic-Expressions-and-Equations-1/Quadratic-Identities/Quadratic-Identities-in-Numerical-Cases/Square-just-below-a-round-number.xml`, after `numbers-and-algebra/quadratic-expressions-and-equations/subsubsec-quadratic-identities-in-numerical-cases.ptx#auto_z7pel3ud`)

## Similarity and Enlargement

### Fixed or rewritten (7 questions)

- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-1-Similarity/Using-Similar-Triangles-to-Find-Unknown-Side-Lengths_2.xml`
  - DELETED: 98% identical copy of 2-1-1-Similarity/Using-Similar-Triangles-to-Find-Unknown-Side-Lengths.xml (only whitespace/comment differences); not used in the book
- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-2-Enlargement/Negative-enlargement/Calculating-the-perimeter-of-the-original-and-image-triangle-aft.xml`
  - scale factor values did not match the comment (gave -0.5, -3, -5.5) and showed as decimals; now -1/2, -3/2, -2 or -3; qtests added
- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-2-Enlargement/Negative-enlargement/Finding-the-coordinates-of-the-triangle-vertices-after-the-enlar.xml`
  - qtests added (had none)
- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-3-Scale-Factors/2-1-3-2Volume-Scale-Factor/28-2-Similar-Pyramids.xml`
  - the model answer and qtest used a custom rounding function dp() that STACK cannot evaluate inside a test or an input's model answer, so part (c) had no checkable answer; replaced with decimalplaces()
  - part (c) exact float match replaced by NumAbsolute 0.006; double-escaped HTML in the feedback fixed; stale qtest note
- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/Similarity-and-enlargement-in-real-life/Application-of-scale-factors-to-a-cylindrical-model-(revised).xml`
  - DELETED: merged into Application-of-scale-factors-to-a-cylindrical-model.xml (the book's question now uses the revised content)
- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/Similarity-and-enlargement-in-real-life/Application-of-scale-factors-to-a-cylindrical-model.xml`
  - REPLACED by the improved '(revised)' version (randomised height, labelled diagram, 3 qtests; the original had a fixed height and no tests)
- `2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/Using-Similarity-to-Determine-Unknown-Lengths-and-Scale-Factor-T.xml`
  - DELETED: 99% identical 'Test' copy of 2-1-1-Similarity/Using-Similarity-to-Determine-Unknown-Lengths-and-Scale-Factor.xml; not used in the book

### New (9 questions)

- Deciding whether two rectangles are similar (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-1-Similarity/Are-two-rectangles-similar.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsec-introduction-to-similarity.ptx#auto_x1xk9t14`)
- Finding a missing side of similar triangles (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-1-Similarity/Missing-side-of-similar-triangles.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsec-introduction-to-similarity.ptx#auto_x1xk9t14`)
- Matching angles in similar triangles (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-1-Similarity/Matching-angles-in-similar-triangles.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsec-introduction-to-similarity.ptx#auto_x1xk9t14`)
- Height of a tree using similar triangles and shadows (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/Similarity-and-enlargement-in-real-life/Height-of-a-tree-from-shadows.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsec-similarity-and-enlargement-in-real-life.ptx#auto_d6e5a0vd`)
- Map scale: real distances and areas (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/Similarity-and-enlargement-in-real-life/Map-scale-lengths-and-areas.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsec-similarity-and-enlargement-in-real-life.ptx#auto_d6e5a0vd`)
- Volume of a full-size object from a scale model (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/Similarity-and-enlargement-in-real-life/Model-vehicle-volume-scale.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsec-similarity-and-enlargement-in-real-life.ptx#auto_d6e5a0vd`)
- Finding a negative scale factor from coordinates (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-2-Enlargement/Negative-enlargement/Finding-a-negative-scale-factor-from-coordinates.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsubsec-negative-enlargements.ptx#auto_azu67wod`)
- Finding the centre of a negative enlargement (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-2-Enlargement/Negative-enlargement/Centre-of-a-negative-enlargement.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsubsec-negative-enlargements.ptx#auto_azu67wod`)
- Image of a point under a negative enlargement about a centre other than the origin (`2-0-Measurement-Geometry/2-1-Similarity-and-Enlargement/2-1-2-Enlargement/Negative-enlargement/Image-under-a-negative-enlargement-about-a-point.xml`, after `Measurements-and-Geometry/similarity-and-enlargement/subsubsec-negative-enlargements.ptx#auto_azu67wod`)

## Reflection and Congruence

### Fixed or rewritten (5 questions)

- `2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-2-Plane-of-Symmetry/Number-of-Planes-of-Symmetry-in-3D-Shapes.xml`
  - parts (b) 'cuboid' and (c) 'rectangular prism' asked about the same solid (a cuboid is a rectangular prism); (c) now asks about a cube (9 planes)
- `2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-5-Determining-the-Equation-of-a-Mirror-Line/25-3-Reflections.xml`
  - qtest expected penalties updated to the question's penalty (3 values); scores and feedback unchanged
- `2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-7-Congruence-Tests-for-Triangles/Recognize-congruent-triangles.xml`
  - removed a qtest that assumed 'not congruent' is always a wrong choice; on some variants it is the correct answer
- `2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/Reflection-and-congruence-in-real-life/Reflection-and-congruence-in-real-life.xml`
  - qtest expected penalties updated to the question's penalty (3 values); scores and feedback unchanged
- `2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/Reflection-and-congruence-in-real-life/Reflection-and-tessellation---predict-the-fish-colour-(Escher).xml`
  - qtest expected penalties updated to the question's penalty (1 values); scores and feedback unchanged

### New (17 questions)

- Corresponding sides and angles of congruent triangles (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-7-Congruence-Tests-for-Triangles/Corresponding-parts-of-congruent-triangles.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-congruence-in-triangles.ptx#auto_wqb8kzfu`)
- Deciding whether a set of equal parts proves congruence (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-7-Congruence-Tests-for-Triangles/Valid-congruence-conditions.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-congruence-in-triangles.ptx#auto_wqb8kzfu`)
- Finding a horizontal mirror line from a point and its image (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-5-Determining-the-Equation-of-a-Mirror-Line/Horizontal-mirror-line-from-a-point-and-its-image.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-equations-of-mirror-lines.ptx#auto_rpmzhvgu`)
- Finding a vertical mirror line from a point and its image (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-5-Determining-the-Equation-of-a-Mirror-Line/Vertical-mirror-line-from-a-point-and-its-image.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-equations-of-mirror-lines.ptx#auto_rpmzhvgu`)
- Finding the equation of a sloping mirror line (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-5-Determining-the-Equation-of-a-Mirror-Line/Sloping-mirror-line-from-a-point-and-its-image.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-equations-of-mirror-lines.ptx#auto_rpmzhvgu`)
- Distance between an object and its image in a plane mirror (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Distance-between-an-object-and-its-mirror-image.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Letters that look the same in a vertical mirror (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Letters-unchanged-in-a-vertical-mirror.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Lines of symmetry of common plane shapes (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Lines-of-symmetry-of-quadrilaterals-and-triangles.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Orientation of a shape after a reflection (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Orientation-after-a-reflection.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Planes of symmetry of common solids (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Planes-of-symmetry-of-solids.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Reading the real time from a clock seen in a mirror (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Reading-a-clock-in-a-mirror.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Reflecting a point in the x-axis and in the y-axis (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-1-Identifying-Lines-of-Symmetry-Given-an-Object/Reflecting-a-point-in-the-axes.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-properties-of-symmetry-and-reflection.ptx#auto_o51f5sqe`)
- Reflecting a point in a vertical line x = k (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-4-Reflection-of-Different-Shapes-on-a-Plane/Reflecting-a-point-in-a-vertical-line.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-reflecting-objects.ptx#ins-reflecting-objects`)
- Reflecting a point in the line y = -x (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-4-Reflection-of-Different-Shapes-on-a-Plane/Reflecting-a-point-in-y-equals-minus-x.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-reflecting-objects.ptx#ins-reflecting-objects`)
- Reflecting a triangle in the line y = x (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/2-2-4-Reflection-of-Different-Shapes-on-a-Plane/Reflecting-a-triangle-in-y-equals-x.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-reflecting-objects.ptx#ins-reflecting-objects`)
- Angles when light reflects from a plane mirror (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/Reflection-and-congruence-in-real-life/Angle-of-reflection-of-a-light-ray.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-reflection-and-congruence-in-real-life.ptx#auto_vfle2k1f`)
- Shortest path via a river using a reflection (`2-0-Measurement-Geometry/2-2-Reflection-and-Congruence/Reflection-and-congruence-in-real-life/Shortest-path-via-a-river-using-reflection.xml`, after `Measurements-and-Geometry/reflection-and-congruence/subsec-reflection-and-congruence-in-real-life.ptx#auto_vfle2k1f`)

## Rotation

### Fixed or rewritten (9 questions)

- `2-0-Measurement-Geometry/2-3-Rotation/2-3-2-Rotation-on-Different-Planes/Describing-a-rotation.xml`
  - DELETED: identical copy of 2-3-1-Properties-of-Rotation/Describing-a-rotation.xml; not used in the book
- `2-0-Measurement-Geometry/2-3-Rotation/2-3-2-Rotation-on-Different-Planes/Rotation-of-a-triangle-about-the-origin-in-a-clockwise-direction.xml`
  - garbled wording ('rotated through the centre and angle of 90°') rewritten
- `2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Rotational-symmetry-of-solids/Finding-the-number-of-axes-of-rotational-symmetry-a-given-solid-.xml`
  - a regular tetrahedron was said to have 4 axes (it has 7: 4 of order 3 and 3 of order 2, as the book now states); a cylinder was said to have 1 axis but the book (correctly) says infinitely many, so it is left out of the random choice; qtest added
- `2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Rotational-symmetry-of-solids/Finding-the-order-of-symmetry-and-angle-of-rotation-of-a-triangu.xml`
  - qtest added
- `2-0-Measurement-Geometry/2-3-Rotation/2-3-4-Rotation-and-Congruence/Congruence-of-Figures-Using-Transformations.xml`
  - qtests depended on which random case (congruent or not) was drawn, so they failed on half the variants; rebuilt with the teacher's answers, and the two correct-angle branches now share one answer note
- `2-0-Measurement-Geometry/2-3-Rotation/Centre-and-Angle-of-Rotation/Determining-the-Centre-and-Angle-of-Rotation.xml`
  - qtest added
- `2-0-Measurement-Geometry/2-3-Rotation/Centre-and-Angle-of-Rotation/Finding-the-centre-and-angle-of-rotation-of-a-symmetrical-layout.xml`
  - an angle of 270° and -90° describe the same rotation, but only the stored one was accepted (both occur in the random choice); now any angle equal modulo 360° is accepted; qtests added
- `2-0-Measurement-Geometry/2-3-Rotation/Rotation-in-real-life/Calculating-rotation-in-real-life-using-wind-turbines.xml`
  - qtest added
- `2-0-Measurement-Geometry/2-3-Rotation/Rotation-in-real-life/Finding-the-angle-of-rotation-of-a-clock-hand.xml`
  - qtests added

### New (23 questions)

- Finding the angle of a rotation about the origin (`2-0-Measurement-Geometry/2-3-Rotation/Centre-and-Angle-of-Rotation/Angle-of-rotation-about-the-origin-from-coordinates.xml`, after `Measurements-and-Geometry/rotation/subsec-centre-and-angle-of-rotation.ptx#ins-centre-angle-rotation`)
- Distance from the centre is unchanged by rotation (`2-0-Measurement-Geometry/2-3-Rotation/2-3-1-Properties-of-Rotation/Distance-from-the-centre-after-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-properties-of-rotation.ptx#auto_8hix6cae`)
- Properties preserved by a rotation (`2-0-Measurement-Geometry/2-3-Rotation/2-3-1-Properties-of-Rotation/Properties-preserved-by-a-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-properties-of-rotation.ptx#auto_8hix6cae`)
- Rotating a point through 180 degrees about the origin (`2-0-Measurement-Geometry/2-3-Rotation/2-3-1-Properties-of-Rotation/Half-turn-about-the-origin.xml`, after `Measurements-and-Geometry/rotation/subsec-properties-of-rotation.ptx#auto_8hix6cae`)
- Rotating a point through 90 degrees anticlockwise about the origin (`2-0-Measurement-Geometry/2-3-Rotation/2-3-1-Properties-of-Rotation/Quarter-turn-anticlockwise-about-the-origin.xml`, after `Measurements-and-Geometry/rotation/subsec-properties-of-rotation.ptx#auto_8hix6cae`)
- Rotating a line segment through 90 degrees anticlockwise (`2-0-Measurement-Geometry/2-3-Rotation/2-3-2-Rotation-on-Different-Planes/Rotating-a-segment-about-the-origin.xml`, after `Measurements-and-Geometry/rotation/subsec-rotating-objects.ptx#auto_u2gwknzi`)
- Rotating a point 90 degrees clockwise about a centre that is not the origin (`2-0-Measurement-Geometry/2-3-Rotation/2-3-2-Rotation-on-Different-Planes/Rotating-a-point-90-clockwise-about-a-point.xml`, after `Measurements-and-Geometry/rotation/subsec-rotating-objects.ptx#auto_u2gwknzi`)
- Rotating a point through 180 degrees about a centre (`2-0-Measurement-Geometry/2-3-Rotation/2-3-2-Rotation-on-Different-Planes/Half-turn-about-a-point.xml`, after `Measurements-and-Geometry/rotation/subsec-rotating-objects.ptx#auto_u2gwknzi`)
- Rotating a point through 270 degrees anticlockwise about the origin (`2-0-Measurement-Geometry/2-3-Rotation/2-3-2-Rotation-on-Different-Planes/Rotating-a-point-270-anticlockwise.xml`, after `Measurements-and-Geometry/rotation/subsec-rotating-objects.ptx#auto_u2gwknzi`)
- Area of a triangle before and after rotation (`2-0-Measurement-Geometry/2-3-Rotation/2-3-4-Rotation-and-Congruence/Area-unchanged-by-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-and-congruence.ptx#insight-rotation-congruence-keytakeaway`)
- Can a rotation map one triangle onto another? (`2-0-Measurement-Geometry/2-3-Rotation/2-3-4-Rotation-and-Congruence/Can-a-rotation-map-one-triangle-onto-another.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-and-congruence.ptx#insight-rotation-congruence-keytakeaway`)
- Direct or opposite congruence (`2-0-Measurement-Geometry/2-3-Rotation/2-3-4-Rotation-and-Congruence/Direct-or-opposite-congruence-after-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-and-congruence.ptx#insight-rotation-congruence-keytakeaway`)
- Matching sides and angles after a rotation (`2-0-Measurement-Geometry/2-3-Rotation/2-3-4-Rotation-and-Congruence/Matching-parts-after-a-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-and-congruence.ptx#insight-rotation-congruence-keytakeaway`)
- Angle turned by the hour hand of a clock (`2-0-Measurement-Geometry/2-3-Rotation/Rotation-in-real-life/Hour-hand-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-in-real-life.ptx#insight-real-life-rotation`)
- Angles between the seats of a Ferris wheel (`2-0-Measurement-Geometry/2-3-Rotation/Rotation-in-real-life/Ferris-wheel-seats-rotation.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-in-real-life.ptx#insight-real-life-rotation`)
- Number of turns of a bicycle wheel (`2-0-Measurement-Geometry/2-3-Rotation/Rotation-in-real-life/Turns-of-a-bicycle-wheel.xml`, after `Measurements-and-Geometry/rotation/subsec-rotation-in-real-life.ptx#insight-real-life-rotation`)
- Capital letters with rotational symmetry (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Letters-with-rotational-symmetry-of-order-two.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-plane-figures.ptx#auto_5lkam0r4`)
- Finding the order from the angle of rotational symmetry (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Order-from-the-angle-of-rotational-symmetry.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-plane-figures.ptx#auto_5lkam0r4`)
- Order and angle of rotational symmetry of a regular polygon (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Order-and-angle-of-a-regular-polygon.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-plane-figures.ptx#auto_5lkam0r4`)
- Order of rotational symmetry of common shapes (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Order-of-rotational-symmetry-of-quadrilaterals.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-plane-figures.ptx#auto_5lkam0r4`)
- Axes of rotational symmetry of a cube, by type (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Rotational-symmetry-of-solids/Axes-of-a-cube-by-type.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-solids.ptx#auto_6svd7ty9`)
- Axes of rotational symmetry of a square-based cuboid (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Rotational-symmetry-of-solids/Axes-of-a-square-prism.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-solids.ptx#auto_6svd7ty9`)
- Rotational symmetry of a right pyramid (`2-0-Measurement-Geometry/2-3-Rotation/2-3-3-Rotational-Symmetry/Rotational-symmetry-of-solids/Axis-of-a-square-based-pyramid.xml`, after `Measurements-and-Geometry/rotation/subsubsec-rotational-symmetry-of-solids.ptx#auto_6svd7ty9`)

## Trigonometry I

### Fixed or rewritten (7 questions)

- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Exact-Values-of-Sine,-Cosine,-and-Tangent-Without-a-Calculator.xml`
  - DELETED: duplicate of the 'Exact values' question in 2-4-1-2, and both test obtuse angles (120°-150°), which are outside the Grade 10 Trigonometry 1 strand (acute angles only); not used in the book
- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Finding-the-tangent-of-the-the-right-angle-triangle-.xml`
  - title typo ('the the right angle triangle')
- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-2-Sine-and-Cosine-of-an-Acute-Angle/Exact-Values-of-Sine,-Cosine,-and-Tangent-Without-a-Calculator.xml`
  - REWRITTEN: was a fixed (non-random) set of exact values of 120° and 150°: obtuse angles are outside Trigonometry 1 (acute angles); rewritten to find cos and tan of an acute angle from its sine, using Pythagoras
- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-2-Sine-and-Cosine-of-an-Acute-Angle/Finding-Trigonometric-Ratios-in-a-Right-Angled-Triangle.xml`
  - REWRITTEN: duplicated 2-4-1-1/Finding-Trigonometric-Ratios-in-a-Right-Angled-Triangle.xml (same task, fewer checks); rewritten to practise finding sides with sine and cosine
- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-2-Tangent-Cosins-and-Sine-of-30-and-60/Finding-the-Trigonometry-Ratios-in-a-30-60-and-90-Triangle.xml`
  - was not randomised (always 1, 2, √3); now the triangle is scaled by k = 1-5, so learners see that the ratios do not depend on size
- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Calculating-Sine-and-Cosine-Values-Using-a-Calculator.xml`
  - angles restricted to acute (5-85°), as in Trigonometry 1; obtuse angles gave negative cosines not yet taught
- `2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Calculating-sines,cosines-and-tangents-of-acute-angles-using-a-c.xml`
  - angles up to 89.98° made tan huge and steps of 0.02° are not how angles are given; now 5.0-80.0° in steps of 0.1°

### New (36 questions)

- Finding an angle from its cosine (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-2-Sine-and-Cosine-of-an-Acute-Angle/Finding-an-angle-from-its-cosine.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-sines-and-cosines-of-acute-angles.ptx#auto_p7tkrw0g`)
- Finding the hypotenuse using sine (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-2-Sine-and-Cosine-of-an-Acute-Angle/Finding-the-hypotenuse-using-sine.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-sines-and-cosines-of-acute-angles.ptx#auto_p7tkrw0g`)
- Solving an equation using complementary angles (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-2-Sines-and-Cosines-of-Complimentary-Angles/Solving-sin-A-equals-cos-B.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-sines-and-cosines-of-complementary-angles.ptx#auto_95hmh0fe`)
- Using sin(90° − θ) = cos θ (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-2-Sines-and-Cosines-of-Complimentary-Angles/Sine-of-an-angle-from-the-cosine-of-its-complement.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-sines-and-cosines-of-complementary-angles.ptx#auto_95hmh0fe`)
- Angle in an isosceles right-angled triangle (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Angle-in-an-isosceles-right-angled-triangle.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Angle of slope of a ramp (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Angle-of-slope-of-a-ramp.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Finding an angle from its tangent (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Finding-an-angle-from-its-tangent.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Finding the adjacent side using tangent (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Finding-the-adjacent-side-using-tangent.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Finding the opposite side using tangent (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Finding-the-opposite-side-using-tangent.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Height of a flagpole from its shadow (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Height-of-a-flagpole-from-its-shadow.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- How the tangent changes as the angle increases (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Comparing-tangents-of-angles.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Tangent as sine divided by cosine (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Tangent-from-sine-and-cosine.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Tangent ratio from two sides (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-1-Trigonometric-Ratios-of-Acute-Angles/2-4-1-1-Tangent-of-an-Acute-Angle/Tangent-ratio-from-two-sides.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-tangents-of-acute-angles.ptx#auto_0eoqswve`)
- Length of a ramp for a given rise (`2-0-Measurement-Geometry/2-4-Trigonometry-1/Trigonometry-in-Real-Life/Length-of-a-ramp-for-a-given-rise.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-in-real-life.ptx#auto_fmi1zjvk`)
- Safe position for a ladder (`2-0-Measurement-Geometry/2-4-Trigonometry-1/Trigonometry-in-Real-Life/Safe-position-for-a-ladder.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-in-real-life.ptx#auto_fmi1zjvk`)
- Width of a river using a tangent (`2-0-Measurement-Geometry/2-4-Trigonometry-1/Trigonometry-in-Real-Life/Width-of-a-river-using-a-tangent.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-in-real-life.ptx#auto_fmi1zjvk`)
- Cosine from tables with the mean difference (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Cosine-from-tables-with-the-mean-difference.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Evaluating a trigonometric expression with a calculator (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Evaluating-a-trigonometric-expression-with-a-calculator.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Finding an angle from its sine using tables (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Finding-an-angle-from-its-sine-using-tables.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Inverse cosine using a calculator (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Inverse-cosine-using-a-calculator.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Reading the sine of an angle from tables (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Reading-the-sine-of-an-angle-from-tables.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Sine of an angle in degrees and minutes (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Sine-of-an-angle-in-degrees-and-minutes.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Tangent of an angle using a calculator (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-4-Determining-Trigonometric-Ratios-Using-a-Calculator/Tangent-of-an-angle-using-a-calculator.xml`, after `Measurements-and-Geometry/trigonometry-1/subsec-trigonometry-using-tables-and-calculators.ptx#auto_rw65982v`)
- Distance between two boats seen from a lighthouse (`2-0-Measurement-Geometry/2-4-Trigonometry-1/Angle-of-Depression/Distance-between-two-boats-from-a-tower.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-angles-of-depression.ptx#auto_1ne77c8m`)
- Distance of a boat from a cliff (`2-0-Measurement-Geometry/2-4-Trigonometry-1/Angle-of-Depression/Distance-of-a-boat-from-a-cliff.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-angles-of-depression.ptx#auto_1ne77c8m`)
- Finding an angle of depression (`2-0-Measurement-Geometry/2-4-Trigonometry-1/Angle-of-Depression/Finding-an-angle-of-depression.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-angles-of-depression.ptx#auto_1ne77c8m`)
- Angle of elevation of the sun (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-5-Application-of-Trigonometric-Ratios/2-4-5-1-Trigonometric-Ratios-to-Angles-of-Elevation-and-Depressi/Angle-of-elevation-of-the-sun.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-angles-of-elevation.ptx#auto_osspifi4`)
- Height of a kite from the string and angle (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-5-Application-of-Trigonometric-Ratios/2-4-5-1-Trigonometric-Ratios-to-Angles-of-Elevation-and-Depressi/Height-of-a-kite-from-the-string-and-angle.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-angles-of-elevation.ptx#auto_osspifi4`)
- Height of a tree including eye level (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-5-Application-of-Trigonometric-Ratios/2-4-5-1-Trigonometric-Ratios-to-Angles-of-Elevation-and-Depressi/Height-of-a-tree-including-eye-level.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-angles-of-elevation.ptx#auto_osspifi4`)
- Evaluating expressions with 45 degrees exactly (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-1-Tangent-Cosine-and-Sine-of-45/Evaluating-expressions-with-45-degrees.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-0-45-and-90-degrees.ptx#auto_pi5euzb9`)
- Legs of an isosceles right-angled triangle (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-1-Tangent-Cosine-and-Sine-of-45/Legs-of-an-isosceles-right-angled-triangle.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-0-45-and-90-degrees.ptx#auto_pi5euzb9`)
- Sine, cosine and tangent of 0° and 90° (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-1-Tangent-Cosine-and-Sine-of-45/Ratios-of-0-and-90-degrees.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-0-45-and-90-degrees.ptx#auto_pi5euzb9`)
- Evaluating expressions with 30° and 60° exactly (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-2-Tangent-Cosins-and-Sine-of-30-and-60/Evaluating-expressions-with-30-and-60-degrees.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-30-and-60-degrees.ptx#auto_hlthbxem`)
- Finding a special angle from an exact ratio (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-2-Tangent-Cosins-and-Sine-of-30-and-60/Angle-from-an-exact-ratio.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-30-and-60-degrees.ptx#auto_hlthbxem`)
- Height of an equilateral triangle using sin 60° (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-2-Tangent-Cosins-and-Sine-of-30-and-60/Height-of-an-equilateral-triangle.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-30-and-60-degrees.ptx#auto_hlthbxem`)
- Sides of a 30°-60°-90° triangle (`2-0-Measurement-Geometry/2-4-Trigonometry-1/2-4-3-Trigonometric-ratios-of-Special-Angles-30-45-and-60/2-4-3-2-Tangent-Cosins-and-Sine-of-30-and-60/Sides-of-a-30-60-90-triangle.xml`, after `Measurements-and-Geometry/trigonometry-1/subsubsec-special-angles-30-and-60-degrees.ptx#auto_hlthbxem`)

## Area of Polygons

### Fixed or rewritten (11 questions)

- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/2-5-1-Area-of-irregular-polygons/Calculating-the-area-of-an-irregular-piece-of-land.xml`
  - qtests added
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-a-kite/Finding-area-of-a-kite-given-diagonals.xml`
  - exact float match replaced by NumAbsolute 0.01
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-a-kite/Finding-the-area-of-a-kite.xml`
  - REWRITTEN: stated that 'the diagonals of a kite bisect each other' (true only for a rhombus) and computed the sides from that; rewritten so that only the short diagonal is bisected, with the two different side lengths found by Pythagoras
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Using-Two-Sides-and-an-Angle/Finding-the-area-of-a-triangle-using-two-sides-and-an-included-a.xml`
  - included angles restricted to acute angles: sines of obtuse angles are not part of Trigonometry 1
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Using-Two-Sides-and-an-Angle/Finding-the-area-of-land-using-trigonometry.xml`
  - included angles restricted to acute angles: sines of obtuse angles are not part of Trigonometry 1
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-a-Pentagon/Calculating-the-area-of-an-amusement-park-that-is-pentagonal.xml`
  - the 'height of a central triangle' (apothem) was chosen independently of the side, so most variants described a pentagon that cannot be regular; it is now the true apothem s/(2 tan 36°) to 1 d.p.; decimals allowed; tolerance 0.2%
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-a-Pentagon/Finding-the-Area-of-a-Regular-Pentagon.xml`
  - the dimensions came from an arbitrary Pythagorean triple, so the 'regular pentagon' could not exist (its central angle must be 72°); now built from the side so that the slant length is the true centre-to-vertex distance; answers to within 0.5% accepted (rounded slant)
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-a-rectangle/Calculating-the-area-of-a-rectangle.xml`
  - DELETED: near-duplicate of Area-of-a-rectangle/Calculating-area-of-a-rectangle.xml (same task, same distractors, only the number ranges differ); not used in the book
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-a-rectangle/Finding-the-missing-width-of-a-rectangular-bed.xml`
  - qtests added
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-an-octagon/Finding-the-area-of-a-given-octagon-floor-tile.xml`
  - exact match on a decimal area replaced by a 0.2% tolerance
- `2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-heptagons/Calculating-the-area-of-an-heptagon.xml`
  - the apothem was random (4-7 m) and unrelated to the side, so the shape could not be a regular heptagon; now the true apothem s/(2 tan(180°/7)) to 2 d.p.; decimals allowed

### New (30 questions)

- Each interior angle of a regular polygon (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Polygons-and-their-angles/Each-interior-angle-of-a-regular-polygon.xml`, after `Measurements-and-Geometry/area-of-polygons/sec-area-of-polygons.ptx#ins-polygon-definition`)
- Missing angle of an irregular polygon (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Polygons-and-their-angles/Missing-angle-of-an-irregular-polygon.xml`, after `Measurements-and-Geometry/area-of-polygons/sec-area-of-polygons.ptx#ins-polygon-definition`)
- Number of sides from the interior angle (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Polygons-and-their-angles/Number-of-sides-from-the-interior-angle.xml`, after `Measurements-and-Geometry/area-of-polygons/sec-area-of-polygons.ptx#ins-polygon-definition`)
- Regular or irregular polygon (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Polygons-and-their-angles/Regular-or-irregular-polygon.xml`, after `Measurements-and-Geometry/area-of-polygons/sec-area-of-polygons.ptx#ins-polygon-definition`)
- Sum of the interior angles of a polygon (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Polygons-and-their-angles/Sum-of-the-interior-angles-of-a-polygon.xml`, after `Measurements-and-Geometry/area-of-polygons/sec-area-of-polygons.ptx#ins-polygon-definition`)
- Area of a field from a diagonal and offsets (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/2-5-1-Area-of-irregular-polygons/Area-of-a-field-from-a-diagonal-and-offsets.xml`, after `Measurements-and-Geometry/area-of-polygons/subsec-area-of-irregular-polygons.ptx#auto_t8r0z6iy`)
- Area of an L-shaped floor (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/2-5-1-Area-of-irregular-polygons/Area-of-an-L-shaped-floor.xml`, after `Measurements-and-Geometry/area-of-polygons/subsec-area-of-irregular-polygons.ptx#auto_t8r0z6iy`)
- Apothem and area of a regular polygon (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Regular-Polygons/Apothem-and-area-of-a-regular-polygon.xml`, after `Measurements-and-Geometry/area-of-polygons/subsec-area-of-regular-polygons.ptx#ins-regular-polygon-apothem`)
- Area of a regular hexagon from side and apothem (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Regular-Polygons/Area-of-a-regular-hexagon-from-side-and-apothem.xml`, after `Measurements-and-Geometry/area-of-polygons/subsec-area-of-regular-polygons.ptx#ins-regular-polygon-apothem`)
- Area of a regular heptagon from its circumradius (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-heptagons/Area-of-a-regular-heptagon-from-its-circumradius.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-heptagons.ptx#auto_sgn7e6c5`)
- Central angle and area of a heptagon step by step (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-heptagons/Central-angle-and-area-of-a-heptagon-step-by-step.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-heptagons.ptx#auto_sgn7e6c5`)
- Circumradius of a heptagonal garden from its area (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-heptagons/Circumradius-of-a-heptagonal-garden-from-its-area.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-heptagons.ptx#auto_sgn7e6c5`)
- Angle at the vertex of a kite (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-a-kite/Angle-at-the-vertex-of-a-kite.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-kites.ptx#auto_mt70ml8a`)
- Cost of glass for a kite-shaped window (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-a-kite/Cost-of-glass-for-a-kite-shaped-window.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-kites.ptx#auto_mt70ml8a`)
- Missing diagonal of a kite (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-a-kite/Missing-diagonal-of-a-kite.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-kites.ptx#auto_mt70ml8a`)
- Area of a regular octagon from its circumradius (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-an-octagon/Area-of-a-regular-octagon-from-its-circumradius.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-octagons.ptx#auto_4oltyml9`)
- Cost of tiling an octagonal pavilion (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-an-octagon/Cost-of-tiling-an-octagonal-pavilion.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-octagons.ptx#auto_4oltyml9`)
- Area of a parallelogram from two sides and an angle (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-parallelograms/Area-of-a-parallelogram-from-two-sides-and-an-angle.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-parallelograms.ptx#auto_7xnca1qe`)
- Area of a parallelogram: base and perpendicular height (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-parallelograms/Area-of-a-parallelogram-base-and-perpendicular-height.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-parallelograms.ptx#auto_7xnca1qe`)
- Area and side of a rhombus from its diagonals (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-a-rhombus/Area-and-side-of-a-rhombus-from-its-diagonals.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-rhombuses.ptx#auto_f876cqt1`)
- Area of a rhombus from its side and an angle (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-a-rhombus/Area-of-a-rhombus-from-its-side-and-an-angle.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-rhombuses.ptx#auto_f876cqt1`)
- Area of a trapezium (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-trapezium/Area-of-a-trapezium-from-parallel-sides.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-trapeziums.ptx#auto_0489y05w`)
- Area of an isosceles trapezium (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-trapezium/Area-of-an-isosceles-trapezium.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-trapeziums.ptx#auto_0489y05w`)
- Height of a trapezium from its area (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Quadrilaterals/Area-of-trapezium/Height-of-a-trapezium-from-its-area.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-area-of-trapeziums.ptx#auto_0489y05w`)
- Area of a four-sided field using Heron's formula twice (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Heron’s-Formula/Area-of-a-four-sided-field-using-Herons-formula-twice.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-herons-formula.ptx#auto_1jbx8zkl`)
- Area of a triangular plot using Heron's formula (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Heron’s-Formula/Area-of-a-triangular-plot-using-Herons-formula.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-herons-formula.ptx#auto_1jbx8zkl`)
- Semi-perimeter and area using Heron's formula (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Heron’s-Formula/Semi-perimeter-and-area-using-Herons-formula.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-herons-formula.ptx#auto_1jbx8zkl`)
- Area of a triangle using half ab sin C (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Using-Two-Sides-and-an-Angle/Area-of-a-triangle-using-half-ab-sin-C.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-using-two-sides-and-an-angle.ptx#auto_ujgh3fy9`)
- Finding a side from the area and included angle (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Using-Two-Sides-and-an-Angle/Finding-a-side-from-the-area-and-included-angle.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-using-two-sides-and-an-angle.ptx#auto_ujgh3fy9`)
- Finding the included angle from the area (`2-0-Measurement-Geometry/2-5-Area-of-Polygons/Area-of-Triangles/Using-Two-Sides-and-an-Angle/Finding-the-included-angle-from-the-area.xml`, after `Measurements-and-Geometry/area-of-polygons/subsubsec-using-two-sides-and-an-angle.ptx#auto_ujgh3fy9`)

## Area of a Part of a Circle

### Fixed or rewritten (13 questions)

- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-1-Area-of-an-Annulus/Calculating-the-Area-of-a-Wheel-Region.xml`
  - question asks for 3 decimal places but the solution rounded to 3 significant figures; solution aligned; tolerance 0.0006
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-1-Area-of-an-Annulus/Determining-the-Area-of-an-Annulus.xml`
  - asked for 3 significant figures but marked with an absolute tolerance of 3 cm² (accepting many wrong answers and rejecting some 3 s.f. answers); now relative 0.5%; question grammar fixed; pi = 22/7 stated
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-2-Area-of-a-Sector-of-a-Circle/Calculating-the-area-of-a-sector.xml`
  - qtest 2 used an undefined variable Area1 (test always failed); NumDecPlaces replaced by NumAbsolute 0.006
  - using the arc-length formula earned 0.1 marks; now 0 (feedback kept)
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-2-Area-of-a-Sector-of-a-Circle/Determining-the-Angle-of-a-Sector-.xml`
  - forgetting to square the radius earned half marks with the message 'Good job!'; it now scores 0 with corrective feedback; exact-match on the angle replaced by NumAbsolute 0.5 (the area is rounded); decimals allowed; radius now a multiple of 7
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-3-Area-of-an-Annular-Sector/Area-of-a-Sprinkler-s-Sweep.xml`
  - had no question tests; NumDecPlaces (rejects an answer such as 600.2 when 600.20 is expected) replaced by NumAbsolute half a unit in the last place; tests added
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-3-Area-of-an-Annular-Sector/Calculating-Areas-of-a-Mechanical-Arm-Sweep.xml`
  - angle had no degree sign; pi = 22/7 now stated; part (c) is rounded to a whole number but the question did not say so and exact matching was used; all parts now NumAbsolute; decimals allowed
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-3-Area-of-an-Annular-Sector/Calculating-the-Area-Swept-by-a-Windscreen-Wiper.xml`
  - BROKEN before: the input and PRT used A_3sf, which was never defined, so no answer could ever be marked correct; A_3sf now defined; NumDecPlaces (which rejects 12.5 typed for 12.500) replaced by NumAbsolute 0.0006; pi = 22/7 stated in the question
  - distractor added: whole sector without removing the inner part
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-4-Area-of-a-Segment-of-a-Circle/Finding-the-Area-of-a-Circular-Segment.xml`
  - asked for 4 s.f. but used an absolute tolerance of 4 cm² and did not state pi; now relative 0.06% and pi = 22/7 given; the diagram now shows the actual angle (was always 108°); angles 40-160°
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-4-Area-of-a-Segment-of-a-Circle/Finding-the-area-of-segment-.xml`
  - missing units (cm) in the question text
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-5-Area-of-Common-Region-between-two-Intersecting-Circles/Calculating-the-Area-of-Intersecting-Circles.xml`
  - REWRITTEN: the two radii and the two angles at the centres were chosen independently, so the circles described could not exist (the common chord must be the same for both); rewritten so the second angle is derived from the common chord, in three guided parts
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-5-Area-of-Common-Region-between-two-Intersecting-Circles/Calculating-the-Area-of-Overlapping-Circles-During-Planetary-Ali.xml`
  - the distance between centres was random (500-5000 km) and unrelated to the radius and angle - often larger than 2r, so the disks would not even overlap; now d = 2r cos(θ/2); pi stated; NumAbsolute 1
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/Area-of-a-Part-of-a-Circle-in-Real-Life/Area-of-the-Tyre-Cross-Section.xml`
  - had no question tests; NumDecPlaces (rejects an answer such as 600.2 when 600.20 is expected) replaced by NumAbsolute half a unit in the last place; tests added
- `2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/Area-of-a-Part-of-a-Circle-in-Real-Life/Calculating-the-Illuminated-Area.xml`
  - had no question tests; NumDecPlaces (rejects an answer such as 600.2 when 600.20 is expected) replaced by NumAbsolute half a unit in the last place; tests added

### New (17 questions)

- Area swept by the minute hand of a clock (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/Area-of-a-Part-of-a-Circle-in-Real-Life/Area-swept-by-the-minute-hand-of-a-clock.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-a-part-of-a-circle-in-real-life.ptx#auto_wr9s4dmx`)
- Fraction of a cake in one slice (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/Area-of-a-Part-of-a-Circle-in-Real-Life/Fraction-of-a-cake-in-one-slice.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-a-part-of-a-circle-in-real-life.ptx#auto_wr9s4dmx`)
- Mass of a metal washer (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/Area-of-a-Part-of-a-Circle-in-Real-Life/Mass-of-a-metal-washer.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-a-part-of-a-circle-in-real-life.ptx#auto_wr9s4dmx`)
- Area of an annulus from two diameters (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-1-Area-of-an-Annulus/Area-of-an-annulus-from-two-diameters.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-an-annulus.ptx#None`)
- Cost of a path around a circular pond (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-1-Area-of-an-Annulus/Cost-of-a-path-around-a-circular-pond.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-an-annulus.ptx#None`)
- Inner radius of an annulus from its area (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-1-Area-of-an-Annulus/Inner-radius-of-an-annulus-from-its-area.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-an-annulus.ptx#None`)
- Area of an annular sector (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-3-Area-of-an-Annular-Sector/Area-of-an-annular-sector.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-annular-sectors.ptx#None`)
- Seating area of a stadium stand (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-3-Area-of-an-Annular-Sector/Seating-area-of-a-stadium-stand.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-annular-sectors.ptx#None`)
- Common region of two equal circles from the common chord (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-5-Area-of-Common-Region-between-two-Intersecting-Circles/Common-region-of-two-equal-circles-from-the-common-chord.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-common-regions-between-circles.ptx#ins-common-region`)
- Overlapping coverage of two mobile phone masts (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-5-Area-of-Common-Region-between-two-Intersecting-Circles/Overlapping-coverage-of-two-mobile-phone-masts.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-common-regions-between-circles.ptx#ins-common-region`)
- Two equal circles through each other's centres (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-5-Area-of-Common-Region-between-two-Intersecting-Circles/Two-equal-circles-through-each-others-centres.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-common-regions-between-circles.ptx#ins-common-region`)
- Area of a major sector (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-2-Area-of-a-Sector-of-a-Circle/Area-of-a-major-sector.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-sectors.ptx#None`)
- Area of a slice of pizza (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-2-Area-of-a-Sector-of-a-Circle/Area-of-a-slice-of-pizza.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-sectors.ptx#None`)
- Radius of a sector from its area (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-2-Area-of-a-Sector-of-a-Circle/Radius-of-a-sector-from-its-area.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-sectors.ptx#None`)
- Area of a major segment (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-4-Area-of-a-Segment-of-a-Circle/Area-of-a-major-segment.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-segments.ptx#None`)
- Area of a minor segment (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-4-Area-of-a-Segment-of-a-Circle/Area-of-a-minor-segment.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-segments.ptx#None`)
- Water in a horizontal pipe (`2-0-Measurement-Geometry/2-6-Area-of-a-Part-of-a-Circle/2-6-4-Area-of-a-Segment-of-a-Circle/Water-in-a-horizontal-pipe.xml`, after `Measurements-and-Geometry/area-of-a-part-of-a-circle/subsec-area-of-segments.ptx#None`)

## Surface Area and Volume

### Fixed or rewritten (35 questions)

- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-1-Surface-area-of-Prisms/Calculating-the-Surface-Area-of-a-cube.xml`
  - diagram was a complete HTML page with a CDN <script> (stripped by STACK, so no cube was shown); converted to a [[jsxgraph]] block; dividing by 100 instead of 10 000 earned 0.2 marks, now 0; solution typos 5l² and 6 × side fixed
  - qtest expectations updated to the corrected marking: case 3 prt1: 1.0000000/prt1-1-T -> 1/prt1-1-T; case 3 prt2: 0.2000000/prt2-3-T -> 0/prt2-3-T
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-1-Surface-area-of-Prisms/Calculating-the-surface-area-of-the-cube-from-its-net-.xml`
  - mistake nodes 1-2 were unreachable (node 0 ended the tree), so their feedback never appeared; nodes chained
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-10-Volume-of-a-Cuboid/Volume-and-Surface-Area-of-a-Rectangular-Block-.xml`
  - diagram was a full HTML page (not shown in STACK); converted to [[jsxgraph]]; a wrong total volume earned 0.3 marks, now 0 with the same feedback
  - qtest expectations updated to the corrected marking: case 2 prt3: 0.3000000/prt3-2-T -> 0/prt3-2-T
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-10-Volume-of-a-Cuboid/Working-out-the-volume-of-a-cuboid-.xml`
  - REWRITTEN: PRT routing was broken (the correct node led on to a mistake node with an AlgEquiv option of '2'), not converting to m³ earned 0.5 marks, and its tests failed; rewritten in two parts (cm³ then m³)
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-12-Volume-of-a-Pyramid/Calculating-the-Height-and-Volume-of-a-Square-Based-Pyramid.xml`
  - height was rounded to a whole number, so learners who used it got a different volume from the exact one; height now to 2 d.p., volume within 1 cm³; decimals allowed
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-12-Volume-of-a-Pyramid/Calculating-the-Volume-of-a-Triangular-Based-Pyramid.xml`
  - decimals were forbidden, so a volume such as 112/3 m³ could only be entered as a fraction; now 2 d.p. accepted (tolerance 0.006)
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-13-Volume-of-a-Cylinder/Calculating-the-Volume-of-Material-in-a-Hollow-Cylinder.xml`
  - a 'pipe' 20-75 m in radius is unrealistic: units changed to cm; the answer is rounded to a whole number and pi = 3.142 is used, but neither was stated; now stated, NumAbsolute 1
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-13-Volume-of-a-Cylinder/Calculating-the-Volume-of-a-Cylinder.xml`
  - typo 'ow'; volume unit cm² corrected to cm³; tolerance for a 2 d.p. answer was ±2 cm³, now ±0.006
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-14-Volume-of-a-Sphere/Calculating-the-Depth-of-Water-in-a-Cylindrical-Container.xml`
  - REWRITTEN: said 'the volume of water is 4/3 times the volume of the sphere' (more water than the container holds) and compared the depth with an exact float (tolerance 1e-12); rewritten: the full sphere is emptied into a cylinder, two guided parts with sensible tolerances
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-14-Volume-of-a-Sphere/Calculating-the-Volume-of-a-Sphere.xml`
  - asked for 3 decimal places but accepted anything within ±3 cm³; now ±0.0006
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-15-Volume-of-a-Cone/Identifying-the-volume-of-a-cone.xml`
  - REWRITTEN: the 'funnel' had a radius of 89-173 cm, no value of pi or rounding was stated and the answer in m³ was compared with tolerance 3e-12; rewritten with realistic sizes, pi = 22/7, answers in cm³ and litres
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-16-Volume-of-a-Frustum/Calculating-slant-height-of-the-original-cone-and-volume-a-frust.xml`
  - units and rounding were not stated (the volume was expected in litres without saying so); prt1 compared the slant height with a frustum-volume 'mistake' (feedback for the wrong part) - removed from the tree; tolerances matched to the stated rounding
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-16-Volume-of-a-Frustum/Finding-volume-of-a-frustum-given-dimensions-.xml`
  - node 1 tested an undefined input 'ans' (the 'forgot to convert to litres' feedback could never show); had no tests
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-17-Volume-of-Composite-solids/Finding-the-volume-of-a-given-composite-solid.xml`
  - decimals were forbidden, so only an exact answer in pi could be entered; decimals now allowed (relative tolerance 0.01%)
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-2-Surface-area-of-a-cuboid/Determining-the-surface-area-of-the-closed-cuboid-from-its-net-.xml`
  - mistake nodes 1-3 were unreachable; nodes chained
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-2-Surface-area-of-a-cuboid/Surface-Area-of-an-Open-Rectangular-Chalk-Box.xml`
  - wrong answers (closed-box formula, faces counted once) earned 0.5 and 0.1 marks; now 0, feedback kept
  - qtest expectations updated to the corrected marking: case 2 prt1: 0.5000000/prt1-2-T -> 0/prt1-2-T; case 3 prt1: 0.1000000/prt1-3-T -> 0/prt1-3-T
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-2-Surface-area-of-a-cuboid/Volume-and-Surface-Area-of-a-Rectangular-Block-.xml`
  - diagram was a full HTML page (not shown in STACK); converted to [[jsxgraph]]; solution used length × length for the third face
  - qtest expectations updated to the corrected marking: case 1 prt1: 1.0000000/prt1-1-T -> 0/prt1-2-T; case 2 prt1: 0.0000000/prt1-2-T -> 1/prt1-1-T
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-4-Surface-Area-of-a-Sphere/Determining-the-Radius-of-a-Sphere-.xml`
  - tank radius up to 140 m and pi not stated; now 0.7-3.5 m with pi = 22/7, decimals allowed
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-5-Surface-Area-of-a-Triangular-Prism/Finding-the-Surface-Area-of-a-Composite-Solid.xml`
  - wrong answers earned 0.4 marks; now 0, feedback kept
  - qtest expectations updated to the corrected marking: case 2 prt2: 0.4000000/prt2-2-T -> 0/prt2-2-T; case 3 prt1: 0.4000000/prt1-2-T -> 0/prt1-2-T
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-5-Surface-Area-of-a-Triangular-Prism/Finding-the-Surface-Area-of-a-Triangular-Prism-(Tent-Problem).xml`
  - solution used metres while the question is in centimetres
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-5-Surface-Area-of-a-Triangular-Prism/Finding-the-Surface-Area-of-a-Triangular-Prism.xml`
  - units were inches (in., in.²); the Kenyan curriculum uses metric units: changed to cm
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-6-Surface-area-of-a-Cone/Calculating-the-surface-area-of-a-cone-from-its-net-.xml`
  - mistake nodes 1-2 were unreachable; nodes chained
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-6-Surface-area-of-a-Cone/Identifying-and-Determining-the-Surface-Area-of-a-Conical-Contai.xml`
  - the list of 'Pythagorean triples' contained [72, 24, 72], which is not a right triangle; replaced by [24, 7, 25]; area tolerance ±3 cm² replaced by 0.1% relative
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-7-Surface-Area-of-Composite-solids/Finding-the-Surface-Area-and-Capacity-of-a-Goblet.xml`
  - qtest expectations updated to the corrected marking: case 1 prt1: 1.0000000/prt1-1-T -> 1/prt1-correct
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-8-Surface-area-of-a-Frustum/Calculating-the-Lateral-Surface-Area-of-a-Frustum-of-a-Square-Py.xml`
  - slant height could equal half the difference of the sides (a flat 'frustum'); slant height now at least 4 m
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Calculating-the-surface-area-of-a-cone-from-its-net-.xml`
  - DELETED: byte-identical copy of the surface-area question of the same name, wrongly placed under the composite-solids VOLUME key takeaway; removed (the original stays in Surface Area)
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Finding-How-Many-Small-Cubes-Fit-Inside-a-Large-Cube.xml`
  - REWRITTEN: the small side did not always divide the large side (a non-whole number of cubes was then rounded, which is not how packing works) and the units were cm² and cm for a volume and a count; rewritten so the blocks fit exactly, with correct units
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Finding-the-Volume-of-a-Cube.xml`
  - diagram was a full HTML page (not shown in STACK); converted to [[jsxgraph]]
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Working-out-the-surface-area-of-a-pyramid-from-its-net.xml`
  - DELETED: byte-identical copy of the surface-area question of the same name, wrongly placed under the composite-solids VOLUME key takeaway; removed (the original stays in Surface Area)
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/Volume-in-real-life/Calculating-the-total-capacity-of-a-rainwater-harvesting-tank.xml`
  - told learners to use pi = 3.142 but marked against the exact pi with an absolute tolerance of 0.001 litres, so the instructed method was marked wrong; now relative 0.05%; $...$ maths delimiters replaced by \(...\)
- `2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/Volume-in-real-life/Calculating-the-total-mass-of-maize-the-silo-in-tonnes.xml`
  - used the undefined symbol pi instead of %pi, so the answer was a symbolic expression; with decimals forbidden and exact AlgEquiv matching nobody could answer it; now %pi, decimals allowed, NumRelative 0.1%
- `2-0-Measurement-Geometry/2-7-Surface-Area/2-7-9-Surface-Area-in-real-life/Surface-area-of-a-storage-box,-made-of-a-hemisphere-and-a-cylind.xml`
  - had no question tests; tests added; exact match on a rounded answer replaced by NumAbsolute 1
- `2-0-Measurement-Geometry/2-7-a-Surface-Area/2-7-8-Surface-area-of-a-Frustum/Surface-area-of-a-frustum-made-from-a-cone-.xml`
  - REWRITTEN: BROKEN before: node 0 tested an undefined input 'ans', a mistake used the undefined variable l, there were no tests and no worked solution; rewritten (slant height from a Pythagorean triple, then total surface area)
- `2-0-Measurement-Geometry/2-7-a-Surface-Area/2-7-9-Surface-Area-in-real-life/Surface-area-of-a-cylindrical-flower-vase.xml`
  - had no question tests; tests added
- `2-0-Measurement-Geometry/2-7-a-Surface-Area/Volume/2-7-11-Volume-of-Prisms/Volume-of-a-triangular-prism.xml`
  - worked solution described a rectangular prism (l × w × h) using undefined variables l and w; rewritten for the triangular prism; it's -> its

### New (49 questions)

- Canvas for a conical tent (`2-0-Measurement-Geometry/2-7-Surface-Area/2-7-9-Surface-Area-in-real-life/Canvas-for-a-conical-tent.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-in-real-life.ptx#auto_1xx0ebcg`)
- Iron sheets for a pyramid roof (`2-0-Measurement-Geometry/2-7-Surface-Area/2-7-9-Surface-Area-in-real-life/Iron-sheets-for-a-pyramid-roof.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-in-real-life.ptx#auto_1xx0ebcg`)
- Leather for footballs (`2-0-Measurement-Geometry/2-7-Surface-Area/2-7-9-Surface-Area-in-real-life/Leather-for-footballs.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-in-real-life.ptx#auto_1xx0ebcg`)
- Tins of paint for a water tank (`2-0-Measurement-Geometry/2-7-Surface-Area/2-7-9-Surface-Area-in-real-life/Tins-of-paint-for-a-water-tank.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-in-real-life.ptx#auto_1xx0ebcg`)
- Wrapping paper for a gift box (`2-0-Measurement-Geometry/2-7-Surface-Area/2-7-9-Surface-Area-in-real-life/Wrapping-paper-for-a-gift-box.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-in-real-life.ptx#auto_1xx0ebcg`)
- Surface area of a capsule (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-7-Surface-Area-of-Composite-solids/Surface-area-of-a-capsule.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-composite-solids.ptx#auto_wfih5wfs`)
- Surface area of a silo with a conical roof (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-7-Surface-Area-of-Composite-solids/Surface-area-of-a-silo-with-a-conical-roof.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-composite-solids.ptx#auto_wfih5wfs`)
- Cone made from a sector (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-6-Surface-area-of-a-Cone/Cone-made-from-a-sector.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cones.ptx#auto_neu180yw`)
- Curved surface area of a cone (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-6-Surface-area-of-a-Cone/Curved-surface-area-of-a-cone.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cones.ptx#auto_neu180yw`)
- Total surface area of a solid cone (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-6-Surface-area-of-a-Cone/Total-surface-area-of-a-solid-cone.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cones.ptx#auto_neu180yw`)
- Area of the label on a tin (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-11-Surface-Area-of-a-Cylinder/Area-of-the-label-on-a-tin.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cylinders.ptx#auto_ifjy51yy`)
- Height of a cylinder from its surface area (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-11-Surface-Area-of-a-Cylinder/Height-of-a-cylinder-from-its-surface-area.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cylinders.ptx#auto_ifjy51yy`)
- Metal sheet for an open cylindrical tank (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-11-Surface-Area-of-a-Cylinder/Metal-sheet-for-an-open-cylindrical-tank.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cylinders.ptx#auto_ifjy51yy`)
- Total surface area of a closed cylinder (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-11-Surface-Area-of-a-Cylinder/Total-surface-area-of-a-closed-cylinder.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-cylinders.ptx#auto_ifjy51yy`)
- Curved surface area of a frustum (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-8-Surface-area-of-a-Frustum/Curved-surface-area-of-a-frustum.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-frustums.ptx#auto_a1o0qa2v`)
- Fabric for a lampshade (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-8-Surface-area-of-a-Frustum/Fabric-for-a-lampshade.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-frustums.ptx#auto_a1o0qa2v`)
- Metal for an open bucket (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-8-Surface-area-of-a-Frustum/Metal-for-an-open-bucket.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-frustums.ptx#auto_a1o0qa2v`)
- Canvas for a ridge tent (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-5-Surface-Area-of-a-Triangular-Prism/Canvas-for-a-ridge-tent.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-prisms.ptx#auto_ded2rew2`)
- Surface area of a right-angled triangular prism (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-5-Surface-Area-of-a-Triangular-Prism/Surface-area-of-a-right-angled-triangular-prism.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-prisms.ptx#auto_ded2rew2`)
- Pyramid surface area from its vertical height (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-3-Surface-Area-of-a-pyramid/Pyramid-surface-area-from-its-vertical-height.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-pyramids.ptx#auto_5fhhpw1j`)
- Surface area of a regular tetrahedron (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-3-Surface-Area-of-a-pyramid/Surface-area-of-a-regular-tetrahedron.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-pyramids.ptx#auto_5fhhpw1j`)
- Total surface area of a square-based pyramid (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-3-Surface-Area-of-a-pyramid/Total-surface-area-of-a-square-based-pyramid.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-pyramids.ptx#auto_5fhhpw1j`)
- Radius of a sphere from its surface area (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-4-Surface-Area-of-a-Sphere/Radius-of-a-sphere-from-its-surface-area.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-spheres.ptx#auto_s6dcuq0p`)
- Surface area of a sphere from its diameter (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-4-Surface-Area-of-a-Sphere/Surface-area-of-a-sphere-from-its-diameter.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-spheres.ptx#auto_s6dcuq0p`)
- Total surface area of a solid hemisphere (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-4-Surface-Area-of-a-Sphere/Total-surface-area-of-a-solid-hemisphere.xml`, after `Measurements-and-Geometry/surface-area/subsec-surface-area-of-spheres.ptx#auto_s6dcuq0p`)
- How long a water tank lasts (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/Volume-in-real-life/How-long-a-water-tank-lasts.xml`, after `Measurements-and-Geometry/volume/subsec-volume-in-real-life.ptx#auto_gayd79f9`)
- Recasting a metal sphere into small balls (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/Volume-in-real-life/Recasting-a-metal-sphere-into-small-balls.xml`, after `Measurements-and-Geometry/volume/subsec-volume-in-real-life.ptx#auto_gayd79f9`)
- Water in a swimming pool (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/Volume-in-real-life/Water-in-a-swimming-pool.xml`, after `Measurements-and-Geometry/volume/subsec-volume-in-real-life.ptx#auto_gayd79f9`)
- Volume of a cube with a hole drilled through (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-17-Volume-of-Composite-solids/Volume-of-a-cube-with-a-hole-drilled-through.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx#ins-composite-volume`)
- Volume of a monument: cuboid with a pyramid (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-17-Volume-of-Composite-solids/Volume-of-a-monument-cuboid-with-a-pyramid.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx#ins-composite-volume`)
- Volume of an ice-cream cone with a hemisphere on top (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-17-Volume-of-Composite-solids/Volume-of-an-ice-cream-cone-with-a-hemisphere-on-top.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx#ins-composite-volume`)
- Height of a cone from its volume (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-15-Volume-of-a-Cone/Height-of-a-cone-from-its-volume.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-cones.ptx#auto_wu4yxy6k`)
- Volume of a cone (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-15-Volume-of-a-Cone/Volume-of-a-cone-basic.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-cones.ptx#auto_wu4yxy6k`)
- Volume of a cone from its slant height (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-15-Volume-of-a-Cone/Volume-of-a-cone-from-its-slant-height.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-cones.ptx#auto_wu4yxy6k`)
- Height of a cylindrical tank from its capacity (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-13-Volume-of-a-Cylinder/Height-of-a-cylindrical-tank-from-its-capacity.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-cylinders.ptx#auto_4km6or3f`)
- Volume of a cylinder from its diameter (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-13-Volume-of-a-Cylinder/Volume-of-a-cylinder-from-its-diameter.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-cylinders.ptx#auto_4km6or3f`)
- Water in a partly filled cylindrical tank (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-13-Volume-of-a-Cylinder/Water-in-a-partly-filled-cylindrical-tank.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-cylinders.ptx#auto_4km6or3f`)
- Capacity of a bucket in litres (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-16-Volume-of-a-Frustum/Capacity-of-a-bucket-in-litres.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-frustums.ptx#auto_bd119epg`)
- Frustum volume as the difference of two cones (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-16-Volume-of-a-Frustum/Frustum-volume-as-the-difference-of-two-cones.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-frustums.ptx#auto_bd119epg`)
- Volume of a frustum from its radii (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-16-Volume-of-a-Frustum/Volume-of-a-frustum-from-its-radii.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-frustums.ptx#auto_bd119epg`)
- Length of a prism from its volume (`2-0-Measurement-Geometry/2-7-a-Surface-Area/Volume/2-7-11-Volume-of-Prisms/Length-of-a-prism-from-its-volume.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-prisms.ptx#auto_zihi17rk`)
- Volume of a triangular prism with mixed units (`2-0-Measurement-Geometry/2-7-a-Surface-Area/Volume/2-7-11-Volume-of-Prisms/Volume-of-a-triangular-prism-with-mixed-units.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-prisms.ptx#auto_zihi17rk`)
- Water in a trapezium-shaped channel (`2-0-Measurement-Geometry/2-7-a-Surface-Area/Volume/2-7-11-Volume-of-Prisms/Water-in-a-trapezium-shaped-channel.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-prisms.ptx#auto_zihi17rk`)
- Height of a rectangular-based pyramid from its volume (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-12-Volume-of-a-Pyramid/Height-of-a-rectangular-based-pyramid-from-its-volume.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-pyramids.ptx#auto_j5ztbnpl`)
- Volume of a pyramid from the slant height of a face (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-12-Volume-of-a-Pyramid/Volume-of-a-pyramid-from-the-slant-height-of-a-face.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-pyramids.ptx#auto_j5ztbnpl`)
- Volume of a square-based pyramid (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-12-Volume-of-a-Pyramid/Volume-of-a-square-based-pyramid.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-pyramids.ptx#auto_j5ztbnpl`)
- Capacity of a hemispherical bowl (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-14-Volume-of-a-Sphere/Capacity-of-a-hemispherical-bowl.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-spheres.ptx#ins-sphere-volume`)
- Radius of a sphere from its volume (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-14-Volume-of-a-Sphere/Radius-of-a-sphere-from-its-volume.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-spheres.ptx#ins-sphere-volume`)
- Volume of a sphere from its diameter (`2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-14-Volume-of-a-Sphere/Volume-of-a-sphere-from-its-diameter.xml`, after `Measurements-and-Geometry/volume/subsec-volume-of-spheres.ptx#ins-sphere-volume`)

## Vectors I

### Fixed or rewritten (13 questions)

- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-10-Translation-Vector/Sequential-Translations-of-a-Point.xml`
  - had no question tests; test added
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-10-Translation-Vector/Translation-Vector.xml`
  - had no question tests; test added
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-4-Addition-of-Vectors/9-1-5-4-Adding-vectors-in-triangles.xml`
  - qtest expectations updated to the corrected marking: case 5 prt1: 0.0000000/prt1-4-F -> 0/prt1-5-F
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-5-Multiplication-of-Vectors-by-a-Scalar/Multiplication-of-vectors-by-a-scalar.xml`
  - had no question tests; tests added
  - removed a qtest whose input (-ta1) STACK cannot evaluate
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-6-Column-Vectors/Column-vectors.xml`
  - feedback contained \mathbf{@vec_b@} etc. (missing braces), which printed '@vec_b@' literally instead of the vector; fixed; tests added
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-7-Position-Vectors/Calculating-position-and-displacement-Vectors.xml`
  - had no question tests; test added
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-7-Position-Vectors/Definition-of-position-vector.xml`
  - had no question tests; test added
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-8-Magnitude-of-a-Vector/9-2-1-10-modulus-of-vectors-(cartesian-2D).xml`
  - qtest 2 entered sqrt(a^2-b^2) without abs, which is imaginary on some variants; now uses the question's own distractor values
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-8-Magnitude-of-a-Vector/Finding-magnitude-of-a-given-vector.xml`
  - had no question tests; test added
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-9-Midpoint-of-a-Vector/Finding-midpoint-between-two-vectors.xml`
  - had no question tests; test added; title said 'midpoint' but the question is about points dividing sides in a ratio
- `2-0-Measurement-Geometry/2-8-Vectors-I/2-8-9-Midpoint-of-a-Vector/Finding-the-midpoint.xml`
  - had no question tests; test added
  - qtest answer note corrected
- `2-0-Measurement-Geometry/2-8-Vectors-I/Representing-vectors-geometrically/Determining-components-of-a-resultant-vector-and-it-s-magnitude.xml`
  - magnitude had to be typed as an exact surd (decimals forbidden, exact match) without saying so; now exact or 2 d.p. accepted; grammar; tests added
- `2-0-Measurement-Geometry/2-8-Vectors-I/Representing-vectors-geometrically/Representing-vectors-geometrically.xml`
  - magnitude had to be typed as an exact surd (decimals forbidden, exact match) without saying so; now exact or 2 d.p. accepted; grammar; tests added

### New (34 questions)

- Magnitude of a sum of vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-8-Magnitude-of-a-Vector/Magnitude-of-a-sum-of-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsec-magnitudes-of-vectors.ptx#auto_ufv3puvt`)
- Magnitude of a vector between two points (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-8-Magnitude-of-a-Vector/Magnitude-of-a-vector-between-two-points.xml`, after `Measurements-and-Geometry/vectors-1/subsec-magnitudes-of-vectors.ptx#auto_ufv3puvt`)
- Unknown component from the magnitude (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-8-Magnitude-of-a-Vector/Unknown-component-from-the-magnitude.xml`, after `Measurements-and-Geometry/vectors-1/subsec-magnitudes-of-vectors.ptx#auto_ufv3puvt`)
- Coordinates of a midpoint (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-9-Midpoint-of-a-Vector/Coordinates-of-a-midpoint.xml`, after `Measurements-and-Geometry/vectors-1/subsec-midpoints-of-vectors.ptx#auto_nzezyj2l`)
- End point from a midpoint (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-9-Midpoint-of-a-Vector/End-point-from-a-midpoint.xml`, after `Measurements-and-Geometry/vectors-1/subsec-midpoints-of-vectors.ptx#auto_nzezyj2l`)
- Position vector of a midpoint (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-9-Midpoint-of-a-Vector/Position-vector-of-a-midpoint.xml`, after `Measurements-and-Geometry/vectors-1/subsec-midpoints-of-vectors.ptx#auto_nzezyj2l`)
- Adding scalars and adding vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-1-Vector-and-Scalar-Quantities/Adding-scalars-and-adding-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vector-and-scalar-quantities.ptx#auto_4foh7kgv`)
- Is the quantity a scalar or a vector? (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-1-Vector-and-Scalar-Quantities/Is-the-quantity-a-scalar-or-a-vector.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vector-and-scalar-quantities.ptx#auto_4foh7kgv`)
- Pick the vector quantity (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-1-Vector-and-Scalar-Quantities/Pick-the-vector-quantity.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vector-and-scalar-quantities.ptx#auto_4foh7kgv`)
- Speed or velocity? (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-1-Vector-and-Scalar-Quantities/Speed-or-velocity.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vector-and-scalar-quantities.ptx#auto_4foh7kgv`)
- Boat crossing a river (`2-0-Measurement-Geometry/2-8-Vectors-I/Vectors-in-real-life/Boat-crossing-a-river.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vectors-in-real-life.ptx#auto_3lwu02ps`)
- Displacement of a delivery drone (`2-0-Measurement-Geometry/2-8-Vectors-I/Vectors-in-real-life/Displacement-of-a-delivery-drone.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vectors-in-real-life.ptx#auto_3lwu02ps`)
- Resultant of two forces (`2-0-Measurement-Geometry/2-8-Vectors-I/Vectors-in-real-life/Resultant-of-two-forces.xml`, after `Measurements-and-Geometry/vectors-1/subsec-vectors-in-real-life.ptx#auto_3lwu02ps`)
- Adding three column vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-4-Addition-of-Vectors/Adding-three-column-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-adding-vectors.ptx#auto_i0ryv94u`)
- Diagonal of a parallelogram (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-4-Addition-of-Vectors/Diagonal-of-a-parallelogram.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-adding-vectors.ptx#auto_i0ryv94u`)
- Column vector from one point to another (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-6-Column-Vectors/Column-vector-from-one-point-to-another.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-column-vectors.ptx#auto_1v2lpigh`)
- Subtracting column vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-6-Column-Vectors/Subtracting-column-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-column-vectors.ptx#auto_1v2lpigh`)
- Unknown components of column vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-6-Column-Vectors/Unknown-components-of-column-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-column-vectors.ptx#auto_1v2lpigh`)
- Completing equal vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-3-Equivalent-Vectors/Completing-equal-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-equivalent-vectors.ptx#auto_vksjne4n`)
- Unknowns from equal vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-3-Equivalent-Vectors/Unknowns-from-equal-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-equivalent-vectors.ptx#auto_vksjne4n`)
- Which vector is equal to the given one? (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-3-Equivalent-Vectors/Which-vector-is-equal-to-the-given-one.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-equivalent-vectors.ptx#auto_vksjne4n`)
- Combination of two vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-5-Multiplication-of-Vectors-by-a-Scalar/Combination-of-two-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-multiplying-vectors-by-scalars.ptx#insight-scalar-multiplication`)
- Finding the scalar multiplier (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-5-Multiplication-of-Vectors-by-a-Scalar/Finding-the-scalar-multiplier.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-multiplying-vectors-by-scalars.ptx#insight-scalar-multiplication`)
- Parallel vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-5-Multiplication-of-Vectors-by-a-Scalar/Parallel-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-multiplying-vectors-by-scalars.ptx#insight-scalar-multiplication`)
- Simplifying a vector expression (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-5-Multiplication-of-Vectors-by-a-Scalar/Simplifying-a-vector-expression.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-multiplying-vectors-by-scalars.ptx#insight-scalar-multiplication`)
- Distance of a point from the origin (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-7-Position-Vectors/Distance-of-a-point-from-the-origin.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-position-vectors.ptx#auto_xgnxcb45`)
- Position vector of a point reached by a displacement (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-7-Position-Vectors/Position-vector-of-a-point-reached-by-a-displacement.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-position-vectors.ptx#auto_xgnxcb45`)
- Vector between two points from their position vectors (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-7-Position-Vectors/Vector-between-two-points-from-their-position-vectors.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-position-vectors.ptx#auto_xgnxcb45`)
- Column vector from a description of movement (`2-0-Measurement-Geometry/2-8-Vectors-I/Representing-vectors-geometrically/Column-vector-from-a-description-of-movement.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-representing-vectors-geometrically.ptx#auto_s7sqi497`)
- Components of a vector drawn at an angle (`2-0-Measurement-Geometry/2-8-Vectors-I/Representing-vectors-geometrically/Components-of-a-vector-drawn-at-an-angle.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-representing-vectors-geometrically.ptx#auto_s7sqi497`)
- Describing a column vector (`2-0-Measurement-Geometry/2-8-Vectors-I/Representing-vectors-geometrically/Describing-a-column-vector.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-representing-vectors-geometrically.ptx#auto_s7sqi497`)
- Finding the translation vector (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-10-Translation-Vector/Finding-the-translation-vector.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-translating-vectors.ptx#auto_oeew97bw`)
- Image of a point under a translation (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-10-Translation-Vector/Image-of-a-point-under-a-translation.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-translating-vectors.ptx#auto_oeew97bw`)
- Object point from its image (`2-0-Measurement-Geometry/2-8-Vectors-I/2-8-10-Translation-Vector/Object-point-from-its-image.xml`, after `Measurements-and-Geometry/vectors-1/subsubsec-translating-vectors.ptx#auto_oeew97bw`)

## Linear Motion

### Fixed or rewritten (11 questions)

- `2-0-Measurement-Geometry/2-9-Linear-Motion/Distance-and-displacement/Finding-the-distance-and-displacement-of-a-delivery-drone.xml`
  - had no question tests; test added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Distance-and-displacement/Finding-the-distance-and-displacement-of-a-hiker-navigating-thro.xml`
  - displacement (a surd) could only be entered exactly - decimals were forbidden; now to 2 d.p.; tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Linear-motion-in-real-life/Application-of-linear-motion-in-emergency-braking.xml`
  - answers such as -25/7 m/s² were marked with tolerance 0.001 without any rounding instruction; now 2 d.p. requested and tolerance 0.006; tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Linear-motion-in-real-life/Finding-the-time-taken-and-the-total-displacement-of-the-elevato.xml`
  - times such as 5/3 s were marked with tolerance 0.001 and no rounding instruction; now 2 d.p.; tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-When-Objects-Move-Toward-Each-Other-(Opposite-Dir/Finding-speeds-of-two-people-cycling-toward-each-other-from-two-.xml`
  - speeds such as 13.5 km/h could not be entered (decimals forbidden); decimals allowed, NumAbsolute 0.01; tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-When-Objects-Move-Toward-Each-Other-(Opposite-Dir/Finding-the-time-and-distance-covered-by-two-motorist-travelling.xml`
  - fractional times and distances had to match exactly (and the distance input forbade decimals); now 2 d.p. with tolerance 0.006; tests added
  - when the two speeds were equal the 'subtracted the speeds' distractor divided by zero and the question failed to load (about 1 variant in 5); fixed
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-When-Objects-Move-Toward-Each-Other-(Opposite-Dir/Finding-the-time-two-cyclist-travelling-towards-each-other-met.xml`
  - the answer (a fraction of an hour) had to be typed exactly as a fraction; now 2 d.p.; wording clarified; tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-when-objects-move-in-the-same-direction/Finding-the-meeting-time-of-two-cyclist-after-starting-at-diffe.xml`
  - delay was a multiple of 1/9 hour (shown as e.g. 2/9 hours); now 15-60 minutes; 2 d.p. requested (tolerance was 0.001 with no rounding stated); tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-when-objects-move-in-the-same-direction/Finding-the-time-taken-by-Bus-A-to-overtake-Bus-B-when-travellin.xml`
  - gap of a few hundred metres gave answers like 0.0537 hours that had to be typed exactly as a fraction; now asked in minutes to 2 d.p.; tests added
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-Time-Graph/Finding-acceleration-and-total-distance-using-velocity-time-grap.xml`
  - a numerically correct answer then went to a NumDecPlaces node that set the score to 0 unless exactly 2 decimals were typed (e.g. 12 instead of 12.00); the value is now accepted
- `2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-Time-Graph/Finding-distance-and-acceleration-from-a-velocity–time-graph.xml`
  - a numerically correct answer then went to a NumDecPlaces node that set the score to 0 unless exactly 2 decimals were typed (e.g. 12 instead of 12.00); the value is now accepted

### New (18 questions)

- Acceleration from a change in velocity (`2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-and-Acceleration-in-Different-Situations/Acceleration-from-a-change-in-velocity.xml`, after `Measurements-and-Geometry/linear-motion/subsec-acceleration.ptx#auto_yyhki9i0`)
- Final velocity and distance under constant acceleration (`2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-and-Acceleration-in-Different-Situations/Final-velocity-and-distance-under-constant-acceleration.xml`, after `Measurements-and-Geometry/linear-motion/subsec-acceleration.ptx#auto_yyhki9i0`)
- Time and distance to stop (`2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-and-Acceleration-in-Different-Situations/Time-and-distance-to-stop.xml`, after `Measurements-and-Geometry/linear-motion/subsec-acceleration.ptx#auto_yyhki9i0`)
- Reading velocities from a displacement-time graph (`2-0-Measurement-Geometry/2-9-Linear-Motion/Interpretation-of-Displacement-Time-Graph/Reading-velocities-from-a-displacement-time-graph.xml`, after `Measurements-and-Geometry/linear-motion/subsec-displacement-time-graphs.ptx#auto_tn6o08qa`)
- Distance and displacement along a straight road (`2-0-Measurement-Geometry/2-9-Linear-Motion/Distance-and-displacement/Distance-and-displacement-along-a-straight-road.xml`, after `Measurements-and-Geometry/linear-motion/subsec-distance-and-displacement.ptx#auto_2evwg1ay`)
- Distance and displacement of a lift (`2-0-Measurement-Geometry/2-9-Linear-Motion/Distance-and-displacement/Distance-and-displacement-of-a-lift.xml`, after `Measurements-and-Geometry/linear-motion/subsec-distance-and-displacement.ptx#auto_2evwg1ay`)
- Laps of a running track (`2-0-Measurement-Geometry/2-9-Linear-Motion/Distance-and-displacement/Laps-of-a-running-track.xml`, after `Measurements-and-Geometry/linear-motion/subsec-distance-and-displacement.ptx#auto_2evwg1ay`)
- Average speed of a journey with a stop (`2-0-Measurement-Geometry/2-9-Linear-Motion/Linear-motion-in-real-life/Average-speed-of-a-journey-with-a-stop.xml`, after `Measurements-and-Geometry/linear-motion/subsec-linear-motion-in-real-life.ptx#auto_kqexk8az`)
- Journey time and arrival time (`2-0-Measurement-Geometry/2-9-Linear-Motion/Linear-motion-in-real-life/Journey-time-and-arrival-time.xml`, after `Measurements-and-Geometry/linear-motion/subsec-linear-motion-in-real-life.ptx#auto_kqexk8az`)
- Train journey between two stations (`2-0-Measurement-Geometry/2-9-Linear-Motion/Linear-motion-in-real-life/Train-journey-between-two-stations.xml`, after `Measurements-and-Geometry/linear-motion/subsec-linear-motion-in-real-life.ptx#auto_kqexk8az`)
- Average speed and average velocity (`2-0-Measurement-Geometry/2-9-Linear-Motion/Speed/Average-speed-and-average-velocity.xml`, after `Measurements-and-Geometry/linear-motion/subsec-speed-and-velocity.ptx#auto_apsvhtro`)
- Converting km/h to m/s (`2-0-Measurement-Geometry/2-9-Linear-Motion/Speed/Converting-km-per-h-to-m-per-s.xml`, after `Measurements-and-Geometry/linear-motion/subsec-speed-and-velocity.ptx#auto_apsvhtro`)
- Constant speed then braking (`2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-Time-Graph/Constant-speed-then-braking.xml`, after `Measurements-and-Geometry/linear-motion/subsec-velocity-time-graphs.ptx#auto_5ccu8yk0`)
- Gradient and area of a velocity-time graph (`2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-Time-Graph/Gradient-and-area-of-a-velocity-time-graph.xml`, after `Measurements-and-Geometry/linear-motion/subsec-velocity-time-graphs.ptx#auto_5ccu8yk0`)
- Triangular velocity-time graph (`2-0-Measurement-Geometry/2-9-Linear-Motion/Velocity-Time-Graph/Triangular-velocity-time-graph.xml`, after `Measurements-and-Geometry/linear-motion/subsec-velocity-time-graphs.ptx#auto_5ccu8yk0`)
- Two trains passing each other (`2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-When-Objects-Move-Toward-Each-Other-(Opposite-Dir/Two-trains-passing-each-other.xml`, after `Measurements-and-Geometry/linear-motion/subsubsec-relative-speeds-of-objects-moving-in-different-directions.ptx#auto_q50t6emd`)
- A car catching up with a lorry (`2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-when-objects-move-in-the-same-direction/A-car-catching-up-with-a-lorry.xml`, after `Measurements-and-Geometry/linear-motion/subsubsec-relative-speeds-of-objects-moving-in-the-same-direction.ptx#auto_z79p4nuh`)
- A train overtaking a walker (`2-0-Measurement-Geometry/2-9-Linear-Motion/Relative-speed-when-objects-move-in-the-same-direction/A-train-overtaking-a-walker.xml`, after `Measurements-and-Geometry/linear-motion/subsubsec-relative-speeds-of-objects-moving-in-the-same-direction.ptx#auto_z79p4nuh`)

## Statistics I

### Fixed or rewritten (8 questions)

- `3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-1-Sources-of-Data/Classifying-primary-and-secondary-data.xml`
  - removed a qtest with blank inputs (cannot be evaluated)
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Analysis-of-ungrouped-data-for-kabras-sugar-company.xml`
  - median/mode inputs forbade decimals, so a learner who typed the mean (a decimal) there got 'invalid' instead of the 'that is the mean' feedback
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Reading-an-ungrouped-frequency-table.xml`
  - when the most common mark was also the highest mark, the 'that's the highest mark' feedback could never apply; mode now never in the last row
  - when the largest frequency equalled the modal mark, the 'you gave the frequency' feedback could not work; avoided
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Constructing-frequency-tables-and-calculating-mean-and-median.xml`
  - CONVENTION: grouped median estimate now uses the lower class boundary (the book's method) instead of the lower class limit
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Finding-mean,-median-and-modal-class-for-grouped-data.xml`
  - CONVENTION: grouped median estimate now uses the lower class boundary (the book's method) instead of the lower class limit
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Grouped-mean-vs-actual-mean.xml`
  - removed a qtest that assumed the grouped and actual means always differ (on some variants they agree to 2 d.p.)
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Grouped-median-median-class-and-interpolation.xml`
  - CONVENTION: the question used the lower class LIMIT for L and told learners that the boundary (the book's method) was wrong; the book's key takeaway and all its worked examples use the lower class BOUNDARY (e.g. 139.5); question now follows the book and the limit-based answer gets the corrective feedback
- `3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Grouped-median-vs-actual-median.xml`
  - CONVENTION: grouped median now uses the lower class boundary, as in the book (was the lower class limit, with the book's method marked wrong)

### New (38 questions)

- Frequency density for unequal classes (`3-0-Statistics-Probability/Statistics-1/Drawing-Histograms-and-Frequency-Polygons-of-Data/Frequency-density-for-unequal-classes.xml`, after `Statistics-and-Probability/statistics-1/subsec-histograms-and-frequency-polygons.ptx#auto_utmthqn8`)
- Plotting a point of a frequency polygon (`3-0-Statistics-Probability/Statistics-1/Drawing-Histograms-and-Frequency-Polygons-of-Data/Plotting-a-point-of-a-frequency-polygon.xml`, after `Statistics-and-Probability/statistics-1/subsec-histograms-and-frequency-polygons.ptx#auto_utmthqn8`)
- Frequencies from a histogram with unequal widths (`3-0-Statistics-Probability/Statistics-1/3-1-5-Interpretation-of-data/3-1-5-1-Interpreting-Histograms-and-Frequency-Polygons-of-Data/Frequencies-from-a-histogram-with-unequal-widths.xml`, after `Statistics-and-Probability/statistics-1/subsec-interpretation-of-data.ptx#auto_dumrhgjp`)
- Percentage above a value from grouped data (`3-0-Statistics-Probability/Statistics-1/3-1-5-Interpretation-of-data/3-1-5-1-Interpreting-Histograms-and-Frequency-Polygons-of-Data/Percentage-above-a-value-from-grouped-data.xml`, after `Statistics-and-Probability/statistics-1/subsec-interpretation-of-data.ptx#auto_dumrhgjp`)
- Reading a frequency polygon (`3-0-Statistics-Probability/Statistics-1/3-1-5-Interpretation-of-data/3-1-5-1-Interpreting-Histograms-and-Frequency-Polygons-of-Data/Reading-a-frequency-polygon.xml`, after `Statistics-and-Probability/statistics-1/subsec-interpretation-of-data.ptx#auto_dumrhgjp`)
- Choosing the best average (`3-0-Statistics-Probability/Statistics-1/Statistics-in-Real-Life/Choosing-the-best-average.xml`, after `Statistics-and-Probability/statistics-1/subsec-statistics-in-real-life.ptx#auto_7ah1zzwh`)
- Comparing the consistency of two athletes (`3-0-Statistics-Probability/Statistics-1/Statistics-in-Real-Life/Comparing-the-consistency-of-two-athletes.xml`, after `Statistics-and-Probability/statistics-1/subsec-statistics-in-real-life.ptx#auto_7ah1zzwh`)
- Predicting a harvest from a sample (`3-0-Statistics-Probability/Statistics-1/Statistics-in-Real-Life/Predicting-a-harvest-from-a-sample.xml`, after `Statistics-and-Probability/statistics-1/subsec-statistics-in-real-life.ptx#auto_7ah1zzwh`)
- Frequency of a class and class width (`3-0-Statistics-Probability/Statistics-1/3-1-2-Representing-Data-using-a-Frequency-Distribution-Table/Frequency-of-a-class-and-class-width.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-frequency-distribution-tables-grouped.ptx#auto_gr6n5dpq`)
- Number of classes needed (`3-0-Statistics-Probability/Statistics-1/3-1-2-Representing-Data-using-a-Frequency-Distribution-Table/Number-of-classes-needed.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-frequency-distribution-tables-grouped.ptx#auto_gr6n5dpq`)
- Reading a grouped frequency table (`3-0-Statistics-Probability/Statistics-1/3-1-2-Representing-Data-using-a-Frequency-Distribution-Table/Reading-a-grouped-frequency-table.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-frequency-distribution-tables-grouped.ptx#auto_gr6n5dpq`)
- Counting values in raw data (`3-0-Statistics-Probability/Statistics-1/3-1-2-Representing-Data-using-a-Frequency-Distribution-Table/Counting-values-in-raw-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-frequency-distribution-tables.ptx#auto_q46i3g7t`)
- Relative frequency from a table (`3-0-Statistics-Probability/Statistics-1/3-1-2-Representing-Data-using-a-Frequency-Distribution-Table/Relative-frequency-from-a-table.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-frequency-distribution-tables.ptx#auto_q46i3g7t`)
- Using an ungrouped frequency table (`3-0-Statistics-Probability/Statistics-1/3-1-2-Representing-Data-using-a-Frequency-Distribution-Table/Using-an-ungrouped-frequency-table.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-frequency-distribution-tables.ptx#auto_q46i3g7t`)
- Estimated mean of grouped data (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Estimated-mean-of-grouped-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean-grouped.ptx#auto_gcya54qj`)
- Estimated mean with unequal classes (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Estimated-mean-with-unequal-classes.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean-grouped.ptx#auto_gcya54qj`)
- Missing frequency from the estimated mean (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Missing-frequency-from-the-estimated-mean.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean-grouped.ptx#auto_gcya54qj`)
- Combined mean of two groups (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Combined-mean-of-two-groups.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean.ptx#auto_edtyjptc`)
- Mean from a frequency table (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Mean-from-a-frequency-table.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean.ptx#auto_edtyjptc`)
- Mean of a list of values (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Mean-of-a-list-of-values.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean.ptx#auto_edtyjptc`)
- Missing value from the mean (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Missing-value-from-the-mean.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mean.ptx#auto_edtyjptc`)
- Estimating the median of grouped data (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Estimating-the-median-of-grouped-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-median-grouped.ptx#auto_s6k7rxyn`)
- Half the total frequency and the median class (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Half-the-total-frequency-and-the-median-class.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-median-grouped.ptx#auto_s6k7rxyn`)
- Median class and cumulative frequency (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Median-class-and-cumulative-frequency.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-median-grouped.ptx#auto_s6k7rxyn`)
- Median after adding a value (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Median-after-adding-a-value.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-median.ptx#auto_pcgoec9d`)
- Median from a frequency table (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Median-from-a-frequency-table.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-median.ptx#auto_pcgoec9d`)
- Position of the median (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Position-of-the-median.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-median.ptx#auto_pcgoec9d`)
- Best method for a large survey (`3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-2-Methods-of-Data-Collection/Best-method-for-a-survey-goal.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-methods-of-data-collection.ptx#auto_pa0e3x9e`)
- Disadvantages of data collection methods (`3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-2-Methods-of-Data-Collection/Disadvantages-of-data-collection-methods.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-methods-of-data-collection.ptx#auto_pa0e3x9e`)
- Naming the method of data collection (`3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-2-Methods-of-Data-Collection/Naming-the-method-of-data-collection.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-methods-of-data-collection.ptx#auto_pa0e3x9e`)
- Midpoint and boundaries of the modal class (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Midpoint-and-boundaries-of-the-modal-class.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mode-grouped.ptx#auto_sdbd37ew`)
- Modal class from a description (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Modal-class-from-a-list-of-frequencies.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mode-grouped.ptx#auto_sdbd37ew`)
- Modal class of grouped data (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-2-Grouped-Data-for-Measures-of-Central-Tendency/Modal-class-of-grouped-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mode-grouped.ptx#auto_sdbd37ew`)
- Mode from a frequency table (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Mode-from-a-frequency-table.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mode.ptx#auto_tc3pvwop`)
- Mode, median and mean of a small list (`3-0-Statistics-Probability/Statistics-1/3-1-3-Measures-of-Central-Tendency/3-1-3-1-Ungrouped-Data-for-Measures-of-Central-Tendency/Mode-median-and-mean-of-a-small-list.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-mode.ptx#auto_tc3pvwop`)
- A source of secondary data (`3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-1-Sources-of-Data/A-source-of-secondary-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-sources-of-data.ptx#auto_ktorbmjt`)
- Advantages of primary and secondary data (`3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-1-Sources-of-Data/Advantages-of-primary-and-secondary-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-sources-of-data.ptx#auto_ktorbmjt`)
- Primary or secondary data? (`3-0-Statistics-Probability/Statistics-1/3-1-1-Collection-of-Data/3-1-1-1-Sources-of-Data/Primary-or-secondary-data.xml`, after `Statistics-and-Probability/statistics-1/subsubsec-sources-of-data.ptx#auto_ktorbmjt`)

## Probability I

### Fixed or rewritten (10 questions)

- `3-0-Statistics-Probability/Probability-1/Law-of-Probability/Addition-Law-of-Probability/Circuits-using-probability.xml`
  - said the components are independent but gave P(A and B) = 1 - (max+1)/100, which is not P(A)P(B); now P(A and B) = P(A)P(B); exact-decimal AlgEquiv replaced by NumAbsolute
- `3-0-Statistics-Probability/Probability-1/Law-of-Probability/Addition-Law-of-Probability/Drawings-Balls-from-a-bag-probability.xml`
  - probabilities could only be entered as fractions (decimals forbidden); decimals now accepted (to 3 d.p.)
- `3-0-Statistics-Probability/Probability-1/Law-of-Probability/Addition-Law-of-Probability/Simple-probability.xml`
  - probabilities could only be entered as fractions (decimals forbidden); decimals now accepted (to 3 d.p.)
- `3-0-Statistics-Probability/Probability-1/Law-of-Probability/multiplication-rule/A-bag-has-6-red-and-4-blue-balls-.xml`
  - title gave fixed numbers (6 red, 4 blue) although the question is randomised; had no tests
- `3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Independent-Events/Calculating-the-conditional-probability-of-independent-events.xml`
  - 2 d.p. answer was compared exactly (AlgEquiv); now NumAbsolute 0.0051
- `3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Mutually-Exclusive/Find-the-conditional-probabilities-for-mutually-exclusive-events.xml`
  - decimals were forbidden although every answer is a decimal such as 0.4; the title called the events mutually exclusive, but hitting with both shots has non-zero probability (they are not) - retitled and moved to the addition rule
- `3-0-Statistics-Probability/Probability-1/Probability-Experiment-and-Sample-Space/Identifying-sample-space-of-a-simple-probability-experiment.xml`
  - third experiment said 'a day from the weekend' but told learners to use Mon...Sun 'to denote weekdays' (contradictory), and the answer {Sat, Sun} could not be entered; replaced by a four-section spinner
- `3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Find-the-probability-of-picking-a-card-from-a-deck.xml`
  - REWRITTEN: 'a number less than xx from a deck of cards' was ambiguous (are aces 1? picture cards?), the 2 d.p. answer was tested with LowestTerms, and there was no worked solution; rewritten with a clear description of the pack, in two parts
- `3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Identifying-the-range-of-probability-in-different-situations.xml`
  - the value was always between 0 and 1, so the answer was always 'Yes'; values outside [0, 1] now appear too
- `3-0-Statistics-Probability/Probability-1/Tree-Diagrams-and-Independent-Events/tree-diagram.xml`
  - had no question tests; test added

### New (30 questions)

- Are the events independent? (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Independent-Events/Are-the-events-independent.xml`, after `Statistics-and-Probability/probability-1/subsec-independent-events.ptx#insight-independent-events`)
- At least one success (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Independent-Events/At-least-one-success.xml`, after `Statistics-and-Probability/probability-1/subsec-independent-events.ptx#insight-independent-events`)
- Finding a probability from independence (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Independent-Events/Finding-a-probability-from-independence.xml`, after `Statistics-and-Probability/probability-1/subsec-independent-events.ptx#insight-independent-events`)
- Testing independence with probabilities (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Independent-Events/Testing-independence-with-probabilities.xml`, after `Statistics-and-Probability/probability-1/subsec-independent-events.ptx#insight-independent-events`)
- Choosing a letter from a word (`3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Choosing-a-letter-from-a-word.xml`, after `Statistics-and-Probability/probability-1/subsec-introduction-to-probability.ptx#insight-probability-of-an-event`)
- Counters in a bag (`3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Counters-in-a-bag.xml`, after `Statistics-and-Probability/probability-1/subsec-introduction-to-probability.ptx#insight-probability-of-an-event`)
- Describing a probability on the scale (`3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Describing-a-probability-on-the-scale.xml`, after `Statistics-and-Probability/probability-1/subsec-introduction-to-probability.ptx#insight-probability-of-an-event`)
- Expected number of outcomes (`3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Expected-number-of-outcomes.xml`, after `Statistics-and-Probability/probability-1/subsec-introduction-to-probability.ptx#insight-probability-of-an-event`)
- Probability of events with a die (`3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Probability-of-events-with-a-die.xml`, after `Statistics-and-Probability/probability-1/subsec-introduction-to-probability.ptx#insight-probability-of-an-event`)
- Probability that an event does not happen (`3-0-Statistics-Probability/Probability-1/Probability-of-Simple-Events/Probability-that-an-event-does-not-happen.xml`, after `Statistics-and-Probability/probability-1/subsec-introduction-to-probability.ptx#insight-probability-of-an-event`)
- Are the events mutually exclusive? (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Mutually-Exclusive/Are-the-events-mutually-exclusive.xml`, after `Statistics-and-Probability/probability-1/subsec-mutually-exclusive-events.ptx#insight-mutually-exclusive`)
- Missing probability of exhaustive events (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Mutually-Exclusive/Missing-probability-of-exhaustive-events.xml`, after `Statistics-and-Probability/probability-1/subsec-mutually-exclusive-events.ptx#insight-mutually-exclusive`)
- Or for mutually exclusive events (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Mutually-Exclusive/Or-for-mutually-exclusive-events.xml`, after `Statistics-and-Probability/probability-1/subsec-mutually-exclusive-events.ptx#insight-mutually-exclusive`)
- Or with a die (`3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Mutually-Exclusive/Or-with-a-die.xml`, after `Statistics-and-Probability/probability-1/subsec-mutually-exclusive-events.ptx#insight-mutually-exclusive`)
- Estimating a probability from a survey (`3-0-Statistics-Probability/Probability-1/Probability-in-Real-Life/Estimating-a-probability-from-a-survey.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-in-real-life.ptx#auto_ytekqabe`)
- Expected rainy days (`3-0-Statistics-Probability/Probability-1/Probability-in-Real-Life/Expected-rainy-days.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-in-real-life.ptx#auto_ytekqabe`)
- Penalty kicks (`3-0-Statistics-Probability/Probability-1/Probability-in-Real-Life/Penalty-kicks.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-in-real-life.ptx#auto_ytekqabe`)
- Quality control of light bulbs (`3-0-Statistics-Probability/Probability-1/Probability-in-Real-Life/Quality-control-of-light-bulbs.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-in-real-life.ptx#auto_ytekqabe`)
- Raffle tickets (`3-0-Statistics-Probability/Probability-1/Probability-in-Real-Life/Raffle-tickets.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-in-real-life.ptx#auto_ytekqabe`)
- Coin and die outcomes (`3-0-Statistics-Probability/Probability-1/Probability-Experiment-and-Sample-Space/Coin-and-die-outcomes.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-spaces.ptx#auto_rdlkeyqg`)
- Number of outcomes in a sample space (`3-0-Statistics-Probability/Probability-1/Probability-Experiment-and-Sample-Space/Number-of-outcomes-in-a-sample-space.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-spaces.ptx#auto_rdlkeyqg`)
- Sum of two dice (`3-0-Statistics-Probability/Probability-1/Probability-Experiment-and-Sample-Space/Sum-of-two-dice.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-spaces.ptx#auto_rdlkeyqg`)
- Biased coin tossed twice (`3-0-Statistics-Probability/Probability-1/Tree-Diagrams-and-Independent-Events/Biased-coin-tossed-twice.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-using-tree-diagrams.ptx#insight-tree-rules`)
- Rain and being late (`3-0-Statistics-Probability/Probability-1/Tree-Diagrams-and-Independent-Events/Rain-and-being-late.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-using-tree-diagrams.ptx#insight-tree-rules`)
- Same colour twice with replacement (`3-0-Statistics-Probability/Probability-1/Tree-Diagrams-and-Independent-Events/Same-colour-twice-with-replacement.xml`, after `Statistics-and-Probability/probability-1/subsec-probability-using-tree-diagrams.ptx#insight-tree-rules`)
- Addition rule with an overlap (`3-0-Statistics-Probability/Probability-1/Law-of-Probability/Addition-Law-of-Probability/Addition-rule-with-an-overlap.xml`, after `Statistics-and-Probability/probability-1/subsubsec-addition-rule.ptx#auto_tup0iwki`)
- Three independent events (`3-0-Statistics-Probability/Probability-1/Law-of-Probability/multiplication-rule/Three-independent-events.xml`, after `Statistics-and-Probability/probability-1/subsubsec-multiplication-rule.ptx#insight-multiplication-rule`)
- Two dice: specific outcomes (`3-0-Statistics-Probability/Probability-1/Law-of-Probability/multiplication-rule/Two-dice-specific-outcomes.xml`, after `Statistics-and-Probability/probability-1/subsubsec-multiplication-rule.ptx#insight-multiplication-rule`)
- Two independent events both happening (`3-0-Statistics-Probability/Probability-1/Law-of-Probability/multiplication-rule/Two-independent-events-both-happening.xml`, after `Statistics-and-Probability/probability-1/subsubsec-multiplication-rule.ptx#insight-multiplication-rule`)
- Two sweets without replacement (`3-0-Statistics-Probability/Probability-1/Law-of-Probability/multiplication-rule/Two-sweets-without-replacement.xml`, after `Statistics-and-Probability/probability-1/subsubsec-multiplication-rule.ptx#insight-multiplication-rule`)

## Deletions, moves and lesson-file edits

- UNWIRED 2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Calculating-the-surface-area-of-a-cone-from-its-net-.xml from Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx
- UNWIRED 2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Working-out-the-surface-area-of-a-pyramid-from-its-net.xml from Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx
- UNWIRED 2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Finding-the-Volume-of-a-Cube.xml from Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx
- UNWIRED 2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-8-Surface-area-of-a-Frustum/Calculating-the-Volume-of-a-cuboid.xml from Measurements-and-Geometry/surface-area/subsec-surface-area-of-frustums.ptx
- MOVED volume-of-a-cube (was under composite solids) and volume-of-a-cuboid (was under SURFACE AREA of frustums) to the volume of cubes and cuboids key takeaway
- UNWIRED 2-0-Measurement-Geometry/2-7-a-Surface-Area/2-7-9-Surface-Area-in-real-life/Surface-area-of-a-cylindrical-flower-vase.xml from Measurements-and-Geometry/surface-area/subsec-surface-area-of-composite-solids.ptx
- UNWIRED 2-0-Measurement-Geometry/2-7-a-Surface-Area/2-7-8-Surface-area-of-a-Frustum/Surface-area-of-a-frustum-made-from-a-cone-.xml from Measurements-and-Geometry/surface-area/subsec-surface-area-of-composite-solids.ptx
- UNWIRED 2-0-Measurement-Geometry/2-7-Surface-Area-and-Volume-of-Solids/2-7-9-Volume-of-Solids-/Finding-How-Many-Small-Cubes-Fit-Inside-a-Large-Cube.xml from Measurements-and-Geometry/volume/subsec-volume-of-composite-solids.ptx
- MOVED flower-vase (a cylinder) from composite solids to surface area of cylinders; frustum-from-cone from composite solids to surface area of frustums; small-cubes-in-a-cube from composite volume to volume of cubes and cuboids
- PTX subsubsec-sources-of-data.ptx: removed a stray truncated source="...Definitions-o" attribute from an <exercise> element
- UNWIRED 3-0-Statistics-Probability/Probability-1/Mutually-Exclusive-and-Independent-Events/Mutually-Exclusive/Find-the-conditional-probabilities-for-mutually-exclusive-events.xml from Statistics-and-Probability/probability-1/subsec-mutually-exclusive-events.ptx
- MOVED firing-range question (events not mutually exclusive) from mutually exclusive events to the addition rule key takeaway
