/* Δεδομένα προγράμματος διατροφής: κύκλος 4 εβδομάδων (28 μέρες) που επαναλαμβάνεται.
   Τρόφιμα: τιμές ανά 100 γρ. (ή ανά τεμάχιο όπου per:'τεμ'), από πίνακες σύστασης (USDA / ετικέτες ελληνικών προϊόντων), στρογγυλεμένες. */
(function (G) {
  // [όνομα, κατηγορία, kcal, πρωτ, υδατ, λίπος, ίνες, κορεσμένα, κατάσταση βάρους, {u:[γρ, μονάδα]}, {ck:[συντελεστής, λέξη, γρ ανά μονάδα, μονάδα]}]
  const f = (n, cat, k, p, c, fa, fib, sf, st, u, ck, per) => ({ n, cat, k, p, c, f: fa, fib, sf, st, u, ck, per });
  const F = {
    oats: f('Νιφάδες βρώμης', 'ntou', 375, 13, 60, 7, 10, 1.2, 'ωμό', [10, 'κ.σ.']),
    bread: f('Ψωμί (χωριάτικο ή φραντζόλα)', 'ntou', 265, 9, 49, 3.2, 2.7, 0.7, 'έτοιμο', [30, 'φέτα']),
    toast: f('Ψωμί τοστ', 'ntou', 265, 8.5, 48, 4, 2.5, 1, 'έτοιμο', [25, 'φέτα']),
    pita: f('Πίτα για σουβλάκι', 'ntou', 275, 8, 52, 4, 2.2, 1, 'έτοιμο', [85, 'πίτα']),
    tortilla: f('Τορτίγια', 'ntou', 310, 8, 51, 8, 2.5, 3, 'έτοιμο', [60, 'τορτίγια']),
    bun: f('Ψωμάκι burger', 'ntou', 270, 9, 49, 4, 2.5, 1, 'έτοιμο', [70, 'ψωμάκι']),
    rusk: f('Φρυγανιές', 'ntou', 405, 12, 72, 6.5, 4, 1.5, 'έτοιμο', [9, 'φρυγανιά']),
    creamch: f('Τυρί κρέμα light (τύπου Philadelphia Light)', 'gal', 150, 7, 4.5, 11, 0, 7.3, 'έτοιμο', [15, 'κ.σ.']),
    ricecake: f('Καλαμποκογκοφρέτες Agrino (σκέτες)', 'ntou', 373, 8, 78, 2.3, 4, 0.3, 'έτοιμο', [6, 'γκοφρέτα']),
    rice: f('Ρύζι λευκό (νυχάκι, γλασέ ή καρολίνα)', 'ntou', 355, 7, 79, 0.6, 1, 0.2, 'ωμό', [12, 'κ.σ.'], [3, 'βρασμένο', 160, 'φλιτζ.']),
    pasta: f('Ζυμαρικά (σιμιγδάλι)', 'ntou', 355, 12.5, 71, 1.5, 3, 0.3, 'ωμό', null, [2.3, 'βρασμένα', 140, 'φλιτζ.']),
    orzo: f('Κριθαράκι', 'ntou', 355, 12.5, 71, 1.5, 3, 0.3, 'ωμό', [12, 'κ.σ.'], [2.5, 'μαγειρεμένο', 170, 'φλιτζ.']),
    potato: f('Πατάτες', 'lax', 77, 2, 17, 0.1, 2.2, 0, 'ωμό', [150, 'μέτρια πατάτα'], [0.75, 'ψημένες']),
    sweetpot: f('Γλυκοπατάτα', 'lax', 86, 1.6, 20, 0.1, 3, 0, 'ωμό', [200, 'μέτρια γλυκοπατάτα'], [0.75, 'ψημένη']),
    lentils: f('Φακές (ξερές)', 'ntou', 352, 25, 50, 1.1, 11, 0.2, 'ωμό', null, [2.5, 'βρασμένες', 200, 'φλιτζ.']),
    chicken: f('Κοτόπουλο στήθος φιλέτο', 'kreas', 110, 23, 0, 1.5, 0, 0.4, 'ωμό', [100, 'παλάμη'], [0.75, 'ψημένο']),
    thigh: f('Κοτόπουλο μπούτι χωρίς πέτσα & κόκαλο', 'kreas', 120, 20, 0, 4.3, 0, 1.1, 'ωμό', [100, 'παλάμη'], [0.72, 'ψημένο']),
    beefmince: f('Κιμάς μοσχαρίσιος άπαχος (ελιά ή νουά, ≈ 5% λιπαρά)', 'kreas', 137, 21.4, 0, 5, 0, 2.3, 'ωμό', null, [0.72, 'μαγειρεμένος']),
    beef: f('Μοσχάρι άπαχο (ελιά ή νουά)', 'kreas', 130, 22, 0, 4.5, 0, 1.8, 'ωμό', [100, 'παλάμη'], [0.65, 'μαγειρεμένο']),
    pork: f('Χοιρινό ψαρονέφρι ή φιλέτο', 'kreas', 120, 21, 0, 3.5, 0, 1.2, 'ωμό', [100, 'παλάμη'], [0.72, 'ψημένο']),
    turkey: f('Γαλοπούλα στήθος φιλέτο', 'kreas', 105, 23.5, 0, 1, 0, 0.3, 'ωμό', null, [0.7, 'ψημένη']),
    salmon: f('Σολομός φιλέτο', 'kreas', 208, 20, 0, 13, 0, 2.9, 'ωμό', [150, 'φιλέτο'], [0.8, 'ψημένος']),
    bream: f('Τσιπούρα (καθαρό ψαχνό)', 'kreas', 130, 20, 0, 5.5, 0, 1.3, 'ωμό', [170, 'μέτρια τσιπούρα (350-400 γρ. ολόκληρη)'], [0.8, 'ψημένη']),
    egg: f('Αυγό', 'gal', 143, 12.6, 0.7, 9.5, 0, 3.1, 'ωμό', [50, 'αυγό']),
    ewhite: f('Ασπράδι αυγού', 'gal', 52, 11, 0.7, 0.2, 0, 0, 'ωμό', [33, 'ασπράδι']),
    yog: f('Γιαούρτι στραγγιστό 0%', 'gal', 54, 10, 3.5, 0.2, 0, 0.1, 'έτοιμο', [200, 'κεσεδάκι 200 γρ.', 20, 'κ.σ.']),
    milk: f('Γάλα 1,5%', 'gal', 46, 3.4, 4.8, 1.5, 0, 1, 'έτοιμο', [250, 'ποτήρι']),
    feta: f('Λευκό τυρί light (τύπου φέτα)', 'gal', 180, 18, 1, 11, 0, 7, 'έτοιμο', [30, 'κομμάτι σαν σπιρτόκουτο']),
    cheese: f('Τυρί light σε φέτες (έως 14% λιπαρά)', 'gal', 250, 30, 0, 14, 0, 9, 'έτοιμο', [20, 'φέτα']),
    mozz: f('Μοτσαρέλα light τριμμένη', 'gal', 165, 18, 1, 10, 0, 6.5, 'έτοιμο', [30, 'χούφτα']),
    parm: f('Παρμεζάνα ή γραβιέρα τριμμένη', 'gal', 400, 33, 0, 29, 0, 19, 'έτοιμο', [5, 'κ.γ.']),
    oil: f('Ελαιόλαδο εξαιρετικά παρθένο', 'ntou', 884, 0, 0, 100, 0, 14, '', [13, 'κ.σ.']),
    cashew: f('Κάσιους ανάλατα', 'ntou', 553, 18, 30, 44, 3.3, 7.8, '', [15, 'χούφτα (≈10 κάσιους)']),
    peanut: f('Φυστίκια ανάλατα (αράπικα)', 'ntou', 567, 26, 16, 49, 8.5, 6.8, '', [20, 'χούφτα']),
    pist: f('Φιστίκια Αιγίνης ανάλατα (ψίχα)', 'ntou', 560, 20, 17, 45, 10, 5.5, '', [20, 'χούφτα']),
    pb: f('Φυστικοβούτυρο 100% χωρίς ζάχαρη', 'ntou', 590, 25, 12, 50, 6, 10, 'έτοιμο', [15, 'κ.σ.']),
    chia: f('Σπόροι chia', 'ntou', 486, 17, 8, 31, 34, 3.3, '', [12, 'κ.σ.']),
    honey: f('Μέλι', 'ntou', 304, 0.3, 82, 0, 0, 0, '', [7, 'κ.γ.']),
    mustard: f('Μουστάρδα', 'ntou', 66, 4, 5, 3.5, 3, 0.2, '', [10, 'κ.γ.']),
    tomcan: f('Ντομάτα ψιλοκομμένη (κονσέρβα) ή πασάτα', 'ntou', 28, 1.3, 4.5, 0.2, 1.5, 0, '', [400, 'κονσέρβα 400 γρ.', 100, 'μισό φλιτζ.']),
    olives: f('Ελιές Καλαμών', 'ntou', 230, 1.5, 1, 24, 3, 3.2, '', [5, 'ελιά']),
    banana: f('Μπανάνα', 'fru', 89, 1.1, 20, 0.3, 2.6, 0.1, 'καθαρό', [120, 'μπανάνα']),
    apple: f('Μήλο', 'fru', 52, 0.3, 12, 0.2, 2.4, 0, '', [160, 'μήλο']),
    orange: f('Πορτοκάλι', 'fru', 47, 0.9, 9.4, 0.1, 2.4, 0, 'καθαρό', [160, 'πορτοκάλι']),
    mand: f('Μανταρίνια', 'fru', 53, 0.8, 11.5, 0.3, 1.8, 0, 'καθαρό', [80, 'μανταρίνι']),
    pear: f('Αχλάδι', 'fru', 57, 0.4, 12, 0.1, 3.1, 0, '', [170, 'αχλάδι']),
    kiwi: f('Ακτινίδια', 'fru', 61, 1.1, 12, 0.5, 3, 0, 'καθαρό', [75, 'ακτινίδιο']),
    berries: f('Φρούτα του δάσους ή φράουλες (κατεψυγμένα)', 'fru', 45, 1, 9, 0.3, 4, 0, '', [140, 'φλιτζ.']),
    pomeg: f('Ρόδι (σπόροι)', 'fru', 83, 1.7, 14.7, 1.2, 4, 0.1, '', [15, 'κ.σ.']),
    lemon: f('Λεμόνι (χυμός)', 'fru', 22, 0.4, 6.9, 0.2, 0.3, 0, '', [15, 'κ.σ.']),
    avocado: f('Αβοκάντο', 'fru', 160, 2, 2, 15, 7, 2.1, 'καθαρό', [50, 'τέταρτο αβοκάντο']),
    tomato: f('Ντομάτες', 'lax', 18, 0.9, 2.7, 0.2, 1.2, 0, '', [120, 'μέτρια ντομάτα']),
    lettuce: f('Μαρούλι ή σαλατικά', 'lax', 15, 1.4, 1.5, 0.2, 1.3, 0, '', [50, 'φλιτζ.']),
    carrot: f('Καρότα', 'lax', 41, 0.9, 7, 0.2, 2.8, 0, '', [70, 'καρότο']),
    spinach: f('Σπανάκι', 'lax', 23, 2.9, 1.4, 0.4, 2.2, 0, '', [30, 'φλιτζ. ωμό']),
    peas: f('Αρακάς κατεψυγμένος', 'lax', 77, 5.2, 13.6, 0.4, 4.5, 0.1, 'κατεψυγμένο', [150, 'φλιτζ.'], [1.05, 'μαγειρεμένος', 160, 'φλιτζ.']),
    onion: f('Κρεμμύδια', 'lax', 40, 1.1, 7.6, 0.1, 1.7, 0, '', [100, 'κρεμμύδι']),
    greens: f('Χόρτα (βλίτα, ραδίκια, σέσκουλα)', 'lax', 35, 2.5, 4, 0.5, 3.5, 0.1, '', [100, 'φλιτζ. βραστά']),
    // Έτοιμα από σούπερ μάρκετ / κρεοπωλείο (ενδεικτικές τιμές, διορθώνονται με την ετικέτα)
    granola: f('Granola έτοιμη (χωρίς προσθήκη ζάχαρης)', 'ntou', 440, 10, 62, 15, 8, 2.5, 'έτοιμο', [10, 'κ.σ.']),
    tzatziki: f('Τζατζίκι έτοιμο', 'gal', 115, 5, 4, 9, 0.3, 4.5, 'έτοιμο', [20, 'κ.σ.']),
    chslice: f('Γαλοπούλα καπνιστή φιλέτο Ifantis «Απλά 8»', 'kreas', 115, 22, 0.6, 2.7, 0, 0.7, 'έτοιμο', [15, 'φέτα']),
    chburger: f('Μπιφτέκι κοτόπουλου έτοιμο (≈ 130 γρ. ωμό)', 'kreas', 195, 23.4, 5.2, 9.1, 0.7, 2.6, '', null, null, 'τεμ'),
    // Σπιτικές παρασκευές (βλ. συνταγές). batch: ποσότητα παρτίδας και υλικά
    oatbar: f('Μπάρα βρώμης (σπιτική)', 'prep', 150, 4.8, 19.4, 5.2, 3.8, 1, '', null, null, 'τεμ'),
    // Έξω (ενδεικτικές τιμές ανά τεμάχιο)
    o_pita_ch: f('Πίτα καλαμάκι κοτόπουλο (ντομάτα, κρεμμύδι, τζατζίκι, ΧΩΡΙΣ πατάτες)', 'out', 420, 28, 42, 15, 3, 4, '', null, null, 'τεμ'),
    o_kal_ch: f('Καλαμάκι κοτόπουλο σκέτο', 'out', 160, 24, 1, 7, 0, 1.8, '', null, null, 'τεμ'),
    o_salad: f('Σαλάτα μαγαζιού χωρίς τυρί (λίγο λάδι)', 'out', 130, 2, 8, 10, 3, 1.5, '', null, null, 'τεμ'),
    o_gyro_ch: f('Πίτα γύρος κοτόπουλο (ντομάτα, κρεμμύδι, τζατζίκι, ΧΩΡΙΣ πατάτες)', 'out', 530, 28, 45, 25, 3, 6, '', null, null, 'τεμ'),
    o_kfc_burger: f('KFC Fillet burger χωρίς έξτρα σάλτσα', 'out', 450, 27, 45, 17, 2.5, 3, '', null, null, 'τεμ'),
    o_kfc_coleslaw: f('KFC Coleslaw (μικρό)', 'out', 140, 1, 13, 9, 1.5, 1.3, '', null, null, 'τεμ')
  };

  const B = { // παρτίδες σπιτικών παρασκευών: απόδοση & υλικά
    oatbar: { y: 10, unit: 'τεμ.', ing: [['oats', 200], ['banana', 240], ['pb', 60], ['honey', 20], ['chia', 24]] }
  };

  const salad = [['lettuce', 50], ['tomato', 120], ['carrot', 50], ['oil', 4.5]];
  const m = (id, slot, n, ing, x = {}) => ({ id, slot, n, ing, ...x });
  const M = [
    // ΠΡΩΙΝΑ (~380-450)
    m('pr_turkey_toast', 'b', 'Τοστ με γαλοπούλα καπνιστή, τυρί light & ντομάτα, ακτινίδιο & μανταρίνι', [['toast', 50], ['chslice', 75], ['cheese', 20], ['tomato', 120], ['kiwi', 75], ['mand', 80]], { time: 5, tip: 'Το αλμυρό πρωινό σου, στη θέση του τοστ με μπέικον: ίδια γεύση, 1/3 των κορεσμένων.' }),
    m('pr_wrap', 'b', 'Τορτίγια με γαλοπούλα καπνιστή, τυρί light & ντομάτα, ακτινίδιο', [['tortilla', 60], ['chslice', 75], ['cheese', 20], ['tomato', 100], ['kiwi', 75]], { time: 3, tip: 'Τύλιξε σφιχτά σε λαδόκολλα ή αλουμινόχαρτο και παίρνεται εύκολα στη δουλειά. Αν θες ζεστή, 1 λεπτό σε αντικολλητικό τηγάνι χωρίς λάδι.' }),
    m('pr_wrap_m', 'b', 'Τορτίγια με γαλοπούλα καπνιστή, τυρί light & ντομάτα', [['tortilla', 60], ['chslice', 60], ['cheese', 15], ['tomato', 100]], { time: 3, ns: true, tip: 'Ολόκληρη τορτίγια, χωρίς φρούτο: έτσι βγαίνει στις θερμίδες σου. Τύλιξε σφιχτά σε λαδόκολλα για τη δουλειά.' }),
    m('pr_tt_apple', 'b', 'Τοστ με γαλοπούλα καπνιστή, τυρί light & ντομάτα, μήλο', [['toast', 50], ['chslice', 75], ['cheese', 20], ['tomato', 120], ['apple', 175]], { time: 5 }),
    m('pr_tt_mand', 'b', 'Τοστ με γαλοπούλα καπνιστή, τυρί light & ντομάτα, 2 μανταρίνια', [['toast', 50], ['chslice', 75], ['cheese', 20], ['tomato', 120], ['mand', 175]], { time: 5 }),
    m('pr_pancakes', 'b', 'Πανκέικ βρώμης-μπανάνας με γιαούρτι & μέλι', [['oats', 40], ['egg', 50], ['ewhite', 33], ['banana', 60], ['milk', 60], ['honey', 7], ['yog', 80]], { time: 15, recipe: 'r_pancakes' }),
    m('pr_granola', 'b', 'Γιαούρτι 0% με granola, φρούτα & chia', [['yog', 200], ['granola', 30], ['berries', 100], ['chia', 10]], { time: 2 }),
    m('pr_corncakes', 'b', 'Καλαμποκογκοφρέτες με τυρί κρέμα light, γαλοπούλα καπνιστή & ντομάτα, πορτοκάλι', [['ricecake', 36], ['creamch', 30], ['chslice', 90], ['tomato', 120], ['orange', 160]], { time: 3, tip: 'Άλειψε λεπτά το τυρί κρέμα στις γκοφρέτες και βάλε από πάνω γαλοπούλα και ντομάτα σε φέτες. Φτιάξ\' τες τη στιγμή που τρως, για να μένουν τραγανές.' }),
    // ΣΝΑΚ (~150-220)
    m('sn_apple_cashew', 's', 'Μήλο + κάσιους', [['apple', 160], ['cashew', 15]]),
    m('sn_mand_peanut', 's', 'Μανταρίνια + φυστίκια ανάλατα', [['mand', 160], ['peanut', 15]]),
    m('sn_yog_honey', 's', 'Γιαούρτι 0% με μέλι, κανέλα & φρούτα του δάσους', [['yog', 170], ['honey', 7], ['berries', 75]]),
    m('sn_ricecakes', 's', '4 καλαμποκογκοφρέτες με γαλοπούλα καπνιστή & ντομάτα', [['ricecake', 24], ['chslice', 45], ['tomato', 60]]),
    m('sn_rusk_pb', 's', 'Φρυγανιές με φυστικοβούτυρο & μισή μπανάνα', [['rusk', 18], ['pb', 10], ['banana', 60]]),
    m('sn_veg_tzatz', 's', 'Καρότο σε στικς με τζατζίκι & φρυγανιές', [['carrot', 140], ['tzatziki', 60], ['rusk', 18]]),
    m('sn_oatbar', 's', 'Μπάρα βρώμης + ακτινίδιο', [['oatbar', 1], ['kiwi', 75]], { recipe: 'r_oatbars' }),
    m('sn_egg_carrot', 's', 'Βραστό αυγό, καρότο, ντοματίνια & φρυγανιές', [['egg', 50], ['carrot', 80], ['tomato', 100], ['rusk', 9]]),
    m('sn_rc_cheese', 's', 'Καλαμποκογκοφρέτες με τυρί light & μανταρίνι', [['ricecake', 18], ['cheese', 20], ['mand', 80]], { tip: 'Σνακ γραφείου: τίποτα να ετοιμάσεις.' }),
    m('sn_orange_pist', 's', 'Πορτοκάλι + φιστίκια Αιγίνης', [['orange', 160], ['pist', 15]]),
    m('sn_pear_cheese', 's', 'Αχλάδι, τυρί light & φρυγανιά', [['pear', 170], ['cheese', 20], ['rusk', 9]]),
    m('sn_light', 's', 'Μανταρίνια', [['mand', 160]]),
    // ΜΕΣΗΜΕΡΙΑΝΑ (~550-630)
    m('l_chicken_rice', 'l', 'Κοτόπουλο μαριναρισμένο στο air fryer με ρύζι & σαλάτα', [['chicken', 150], ['oil', 9], ['lemon', 15], ['rice', 50], ['yog', 50], ...salad], { recipe: 'r_chicken_rice' }),
    m('l_lentils', 'l', 'Φακές σούπα με καρότο, ψωμί & φέτα light', [['lentils', 80], ['carrot', 70], ['onion', 50], ['tomcan', 100], ['oil', 9], ['bread', 30], ['feta', 20]], { recipe: 'r_lentils', batch: true }),
    m('l_arakas', 'l', 'Αρακάς λαδερός με πατάτα & καρότο, φέτα light & ψωμί', [['peas', 125], ['potato', 120], ['carrot', 70], ['onion', 50], ['tomcan', 100], ['oil', 9], ['feta', 40], ['bread', 50]], { recipe: 'r_arakas', batch: true }),
    m('l_salmon_pot', 'l', 'Σολομός φούρνου με λεμόνι, baby πατάτες & σαλάτα', [['salmon', 150], ['potato', 150], ['oil', 9], ['lemon', 15], ['lettuce', 50], ['tomato', 120], ['carrot', 50]], { recipe: 'r_salmon_pot' }),
    m('l_bream_greens', 'l', 'Τσιπούρα σχάρας με χόρτα & βραστές πατάτες, λαδολέμονο', [['bream', 180], ['greens', 200], ['potato', 200], ['oil', 9], ['lemon', 15]], { recipe: 'r_bream_grill' }),
    m('l_bream_veg', 'l', 'Τσιπούρα στο φούρνο με πατάτα, καρότο & ντομάτα', [['bream', 180], ['potato', 200], ['carrot', 70], ['tomato', 100], ['onion', 50], ['oil', 9], ['lemon', 15]], { recipe: 'r_bream_oven' }),
    m('l_pork_sweet', 'l', 'Χοιρινό ψαρονέφρι με μουστάρδα & θυμάρι, γλυκοπατάτα & σαλάτα', [['pork', 160], ['mustard', 10], ['sweetpot', 200], ['oil', 9], ...salad], { recipe: 'r_pork_sweet' }),
    m('l_bolognese', 'l', 'Μακαρόνια με μοσχαρίσιο κιμά', [['pasta', 65], ['beefmince', 120], ['tomcan', 200], ['onion', 50], ['carrot', 35], ['oil', 6], ['parm', 5]], { recipe: 'r_bolognese', batch: true }),
    m('l_spanakorizo', 'l', 'Σπανακόρυζο με φέτα light & βραστό αυγό', [['rice', 60], ['spinach', 300], ['onion', 50], ['oil', 9], ['lemon', 15], ['feta', 40], ['egg', 50]], { recipe: 'r_spanakorizo', batch: true }),
    m('l_greens', 'l', 'Χόρτα βραστά με ελαιόλαδο & λεμόνι, ψητό κοτόπουλο, φέτα light & ψωμί', [['greens', 300], ['oil', 9], ['lemon', 15], ['chicken', 140], ['feta', 30], ['bread', 50]], { time: 15, tip: 'Τα έτοιμα βραστά χόρτα (Σκλαβενίτη ή κατεψυγμένα) απλώς τα ζεσταίνεις. Πολύ πλούσια σε φυλλικό οξύ. Το κοτόπουλο: σχάρα ή air fryer 200°C για 14-16′.' }),
    m('l_gemista', 'l', 'Ντομάτες γεμιστές με κιμά και ρύζι, πατάτες στο ταψί', [['tomato', 400], ['beefmince', 100], ['rice', 30], ['potato', 100], ['onion', 50], ['oil', 9], ['feta', 30]], { recipe: 'r_gemista', batch: true }),
    m('l_beef_stew', 'l', 'Μοσχάρι κοκκινιστό με πουρέ πατάτας', [['beef', 150], ['tomcan', 150], ['onion', 50], ['oil', 9], ['potato', 250], ['milk', 50]], { recipe: 'r_beef_stew', batch: true }),
    m('l_souvlaki_home', 'l', 'Σπιτικά σουβλάκια κοτόπουλο σε πίτα με τζατζίκι & σαλάτα', [['chicken', 150], ['pita', 85], ['tzatziki', 60], ['tomato', 60], ['onion', 20], ['oil', 4.5], ['lettuce', 50], ['tomato', 60], ['carrot', 35]], { recipe: 'r_souvlaki' }),
    m('l_lemon_chicken', 'l', 'Κοτόπουλο λεμονάτο με πατάτες φούρνου & τζατζίκι', [['thigh', 160], ['potato', 250], ['oil', 9], ['lemon', 30], ['tzatziki', 50], ['lettuce', 70], ['tomato', 60]], { recipe: 'r_lemon_chicken', batch: true }),
    m('l_curry', 'l', 'Κοτόπουλο κάρυ με γιαούρτι, σπανάκι & ρύζι, σαλάτα', [['chicken', 150], ['yog', 100], ['onion', 50], ['tomcan', 100], ['spinach', 60], ['oil', 6], ['rice', 50], ['lettuce', 50], ['tomato', 60], ['carrot', 50]], { recipe: 'r_curry', batch: true }),
    m('l_fishcakes', 'l', 'Κροκέτες σολομού στο air fryer με τζατζίκι & σαλάτα', [['salmon', 130], ['potato', 120], ['oats', 15], ['egg', 25], ['onion', 20], ['oil', 4.5], ['lemon', 15], ['tzatziki', 50], ['lettuce', 50], ['tomato', 120], ['carrot', 50]], { recipe: 'r_fishcakes' }),
    m('l_giouvetsi', 'l', 'Γιουβέτσι μοσχάρι με κριθαράκι', [['beef', 140], ['orzo', 60], ['tomcan', 150], ['onion', 50], ['oil', 9], ['parm', 5]], { recipe: 'r_giouvetsi', batch: true }),
    m('l_chburger', 'l', 'Μπιφτέκι κοτόπουλου με πατάτες air fryer, σάλτσα γιαουρτιού & σαλάτα', [['chburger', 1], ['yog', 80], ['potato', 200], ['oil', 4.5], ['lettuce', 50], ['tomato', 120], ['carrot', 50], ['oil', 4.5], ['lemon', 15]], { recipe: 'r_chburger' }),
    m('l_chburger_rice', 'l', 'Μπιφτέκι κοτόπουλου με ρύζι, σάλτσα γιαουρτιού & σαλάτα', [['chburger', 1], ['rice', 50], ['yog', 80], ...salad], { recipe: 'r_chburger' }),
    // ΒΡΑΔΙΝΑ (~380-470)
    m('d_chicken_salad', 'd', 'Σαλάτα με ψητό κοτόπουλο, ρόδι & ψωμί', [['chicken', 120], ['lettuce', 120], ['tomato', 150], ['carrot', 50], ['pomeg', 40], ['oil', 9], ['bread', 30]], { time: 15 }),
    m('d_omelet', 'd', 'Ομελέτα με ντομάτα, φέτα light & ρίγανη, ψωμί και σαλάτα', [['egg', 50], ['ewhite', 99], ['tomato', 80], ['feta', 30], ['oil', 4.5], ['bread', 40], ...salad], { time: 15, recipe: 'r_omelet' }),
    m('d_wrap', 'd', 'Wrap με κοτόπουλο, σάλτσα γιαουρτιού-μουστάρδας & λαχανικά + μανταρίνι', [['tortilla', 60], ['chicken', 110], ['yog', 40], ['mustard', 5], ['lettuce', 30], ['tomato', 60], ['carrot', 50], ['oil', 4.5], ['mand', 80]], { time: 15 }),
    m('d_toast', 'd', 'Τοστ με γαλοπούλα καπνιστή & τυρί light, σαλάτα, γιαούρτι με μήλο & κανέλα', [['toast', 50], ['chslice', 75], ['cheese', 20], ['tomato', 60], ['lettuce', 50], ['carrot', 50], ['yog', 100], ['apple', 160]], { time: 10 }),
    m('d_pizza', 'd', 'Πίτσα τορτίγιας με κοτόπουλο & μοτσαρέλα light, σαλάτα, ακτινίδιο', [['tortilla', 60], ['tomcan', 40], ['mozz', 30], ['chicken', 70], ['tomato', 60], ['onion', 20], ['lettuce', 50], ['tomato', 60], ['oil', 4.5], ['kiwi', 75]], { recipe: 'r_pizza' }),
    m('d_quick_plate', 'd', 'Γρήγορο πιάτο: γαλοπούλα καπνιστή, φέτα light, ψωμί, ντομάτα & ελιές', [['chslice', 105], ['feta', 25], ['bread', 60], ['tomato', 150], ['olives', 15], ['oil', 4.5]], { time: 5 }),
    m('d_traybake', 'd', 'Κοτόπουλο με λαχανικά στο ταψί (πατάτα, καρότο, ντομάτα, κρεμμύδι)', [['chicken', 130], ['potato', 180], ['carrot', 100], ['onion', 60], ['tomato', 100], ['oil', 9]], { recipe: 'r_traybake' }),
    m('d_pork_skewers', 'd', 'Σπιτικά καλαμάκια χοιρινά σε πίτα με σαλάτα (fakeaway Παρασκευής)', [['pork', 130], ['pita', 85], ['tzatziki', 40], ['tomato', 60], ['onion', 20], ['lettuce', 50], ['carrot', 35]], { recipe: 'r_souvlaki' }),
    m('d_chburger', 'd', 'Μπιφτέκι κοτόπουλου σε ψωμάκι με ντομάτα, μαρούλι & σάλτσα γιαουρτιού-μουστάρδας', [['chburger', 1], ['bun', 70], ['tomato', 60], ['lettuce', 30], ['yog', 30], ['mustard', 5]], { recipe: 'r_chburger' }),
    m('d_light', 'd', 'Ελαφρύ βραδινό: γιαούρτι με μέλι & ακτινίδιο', [['yog', 200], ['honey', 7], ['kiwi', 75]], { time: 2 }),
    // ΕΞΩ / ΓΙΟΡΤΕΣ
    m('o_souvlaki', 'x', 'ΕΞΩ: Σουβλατζίδικο, 1 πίτα καλαμάκι κοτόπουλο + 1 καλαμάκι σκέτο + σαλάτα', [['o_pita_ch', 1], ['o_kal_ch', 1], ['o_salad', 1]], { out: 1 }),
    m('o_souvlaki_m', 'x', 'ΕΞΩ: Σουβλατζίδικο, 1 πίτα καλαμάκι κοτόπουλο + μισή σαλάτα (τη μοιράζεστε)', [['o_pita_ch', 1], ['o_salad', 0.5]], { out: 1 }),
    m('o_pitogyro', 'x', 'ΕΞΩ: 1 πίτα γύρος κοτόπουλο χωρίς πατάτες + νερό ή zero', [['o_gyro_ch', 1]], { out: 1 }),
    m('o_kfc', 'x', 'ΕΞΩ: KFC, Fillet burger + coleslaw, χωρίς πατάτες, νερό ή zero', [['o_kfc_burger', 1], ['o_kfc_coleslaw', 1]], { out: 1 }),
  ];

  // 30 ημέρες. Ημέρα 1 = Πέμπτη 17/12/2026
  const P = [
    // Εβδομάδα 1
    ['pr_turkey_toast', 'sn_apple_cashew', 'l_chicken_rice', 'sn_ricecakes', 'd_pizza', 'Μέρα 1 του κύκλου: ζύγισμα & μέση το πρωί, πριν φας.'],
    ['pr_pancakes', 'sn_orange_pist', 'l_lentils', 'sn_yog_honey', 'd_chburger', 'Πάρε τα έτοιμα της εβδομάδας: μπιφτέκια κοτόπουλου, τζατζίκι, γαλοπούλα καπνιστή, granola.'],
    ['pr_turkey_toast', 'sn_pear_cheese', 'o_souvlaki', 'sn_apple_cashew', 'd_chicken_salad', 'Μέρα σουβλακιού: δες πώς παραγγέλνεις στην ενότητα «Έξω».'],
    ['pr_corncakes', 'sn_yog_honey', 'l_salmon_pot', 'sn_light', 'd_toast', 'Κυριακή: έλεγξε τη λίστα με τα ψώνια της νέας εβδομάδας.'],
    ['pr_granola', 'sn_ricecakes', 'l_pork_sweet', 'sn_rusk_pb', 'd_traybake', ''],
    ['pr_corncakes', 'sn_light', 'l_chburger', 'sn_yog_honey', 'o_kfc', 'Βράδυ KFC, μέσα στο πρόγραμμα. Χωρίς ενοχές, με επιλογή.'],
    ['pr_wrap', 'sn_orange_pist', 'l_bolognese', 'sn_apple_cashew', 'd_chicken_salad', ''],
    // Εβδομάδα 2
    ['pr_granola', 'sn_mand_peanut', 'l_chburger_rice', 'sn_ricecakes', 'd_omelet', ''],
    ['pr_corncakes', 'sn_mand_peanut', 'l_spanakorizo', 'sn_rusk_pb', 'd_wrap', ''],
    ['pr_turkey_toast', 'sn_yog_honey', 'o_souvlaki', 'sn_apple_cashew', 'd_chicken_salad', 'Σουβλάκι Σαββάτου.'],
    ['pr_corncakes', 'sn_orange_pist', 'l_bream_greens', 'sn_oatbar', 'd_pizza', 'Κυριακή: ψήσε μπάρες βρώμης για την εβδομάδα.'],
    ['pr_wrap', 'sn_apple_cashew', 'l_arakas', 'sn_oatbar', 'd_chicken_salad', ''],
    ['pr_turkey_toast', 'sn_light', 'l_curry', 'sn_yog_honey', 'o_pitogyro', 'Πιτόγυρο απόψε: κοτόπουλο, χωρίς πατάτες μέσα.'],
    ['pr_granola', 'sn_ricecakes', 'l_fishcakes', 'sn_orange_pist', 'd_chburger', ''],
    // Εβδομάδα 3
    ['pr_wrap', 'sn_apple_cashew', 'l_pork_sweet', 'sn_light', 'd_traybake', ''],
    ['pr_pancakes', 'sn_orange_pist', 'l_lemon_chicken', 'sn_yog_honey', 'd_quick_plate', ''],
    ['pr_turkey_toast', 'sn_pear_cheese', 'o_souvlaki', 'sn_apple_cashew', 'd_chicken_salad', 'Σουβλάκι Σαββάτου.'],
    ['pr_corncakes', 'sn_yog_honey', 'l_salmon_pot', 'sn_orange_pist', 'd_chburger', 'Κυριακή: ψώνια για την εβδομάδα (δες τη λίστα).'],
    ['pr_granola', 'sn_pear_cheese', 'l_gemista', 'sn_oatbar', 'd_traybake', 'Τα γεμιστά βγαίνουν για όλη την οικογένεια.'],
    ['pr_turkey_toast', 'sn_light', 'l_lentils', 'sn_yog_honey', 'o_kfc', 'Βράδυ KFC, με τη γνωστή επιλογή.'],
    ['pr_wrap', 'sn_orange_pist', 'l_bream_veg', 'sn_mand_peanut', 'd_chburger', ''],
    // Εβδομάδα 4
    ['pr_granola', 'sn_ricecakes', 'l_chburger', 'sn_yog_honey', 'd_pizza', 'Τελευταία εβδομάδα του κύκλου. Ζύγισμα & μέση σήμερα το πρωί.'],
    ['pr_turkey_toast', 'sn_apple_cashew', 'l_chicken_rice', 'sn_ricecakes', 'd_pork_skewers', 'Fakeaway Παρασκευής: σπιτικά καλαμάκια αντί για delivery.'],
    ['pr_pancakes', 'sn_pear_cheese', 'o_souvlaki', 'sn_light', 'd_chburger', 'Σουβλάκι Σαββάτου.'],
    ['pr_corncakes', 'sn_yog_honey', 'l_giouvetsi', 'sn_mand_peanut', 'd_toast', 'Κυριακή: προετοιμασία (μπάρες βρώμης).'],
    ['pr_wrap', 'sn_pear_cheese', 'l_fishcakes', 'sn_oatbar', 'd_chicken_salad', ''],
    ['pr_turkey_toast', 'sn_light', 'l_beef_stew', 'sn_apple_cashew', 'o_pitogyro', 'Πιτόγυρο απόψε, με τη σωστή επιλογή.'],
    ['pr_pancakes', 'sn_mand_peanut', 'l_curry', 'sn_yog_honey', 'd_wrap', 'Τέλος κύκλου! Αύριο ξεκινάς ξανά από τη Μέρα 1, με ζύγισμα & μέση.'],
    
  ];

  // Προφίλ: ίδιο μενού, διαφορετικές ποσότητες. map: γεύμα → γεύμα που τρώει εκείνος/εκείνη στη θέση του.
  // scale: συντελεστής ποσότητας ανά ομάδα τροφίμων (ισχύει μόνο για τα αρχικά γεύματα του προγράμματος).
  const PROF = {
    k: { name: 'Κωνσταντίνος', voc: 'Κωνσταντίνε', map: {}, scale: null },
    m: { name: 'Μανταλένα', voc: 'Μανταλένα', map: { pr_wrap: 'pr_wrap_m', o_souvlaki: 'o_souvlaki_m', sn_egg_carrot: 'sn_rc_cheese', l_spanakorizo: 'l_greens', pr_turkey_toast: 'pr_tt_apple' },
      dayMap: { '3-b': 'pr_tt_mand', '13-b': 'pr_tt_mand', '20-b': 'pr_tt_mand', '27-b': 'pr_tt_mand' }, // εναλλάξ μήλο / μανταρίνια
      scale: { starch: 0.62, fruit: 0.9, prot: 0.82, fat: 0.85, veg: 1 } }
  };
  const GRP = {
    starch: ['bread', 'toast', 'pita', 'tortilla', 'bun', 'rusk', 'ricecake', 'rice', 'pasta', 'orzo', 'potato', 'sweetpot', 'oats', 'granola', 'lentils', 'honey', 'muffin', 'oatbar'],
    fat: ['oil', 'pist', 'cashew', 'peanut', 'pb', 'olives', 'chia']
  };
  const KEEP = ['egg', 'chburger']; // ολόκληρα τεμάχια
  const grpOf = id => GRP.starch.includes(id) ? 'starch' : GRP.fat.includes(id) ? 'fat' : F[id].cat === 'fru' ? 'fruit' : (F[id].cat === 'kreas' || F[id].cat === 'gal') ? 'prot' : 'veg';
  function scaleIng(ing, sc) {
    if (!sc) return ing;
    return ing.map(([id, g]) => {
      const x = F[id]; if (KEEP.includes(id) || x.cat === 'out') return [id, g];
      const v = g * sc[grpOf(id)];
      if (x.per) return [id, Math.max(0.5, Math.round(v * 2) / 2)];
      return [id, v < 30 ? Math.max(1, Math.round(v)) : Math.round(v / 5) * 5];
    });
  }
  G.DATA = { F, B, M, P, PROF, scaleIng, START: [2026, 11, 17] }; // μήνας 0-based (11 = Δεκέμβριος)
})(typeof window !== 'undefined' ? window : globalThis);
