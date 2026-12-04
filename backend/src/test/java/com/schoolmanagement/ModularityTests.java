package com.schoolmanagement;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;
import org.springframework.modulith.docs.Documenter;

/** Verifie que les modules M1 a M13 / S1 a S4 respectent leurs frontieres (CDC 6.1). */
class ModularityTests {

    private final ApplicationModules modules = ApplicationModules.of(SchoolManagementApplication.class);

    @Test
    void verifiesModularStructure() {
        modules.verify();
    }

    @Test
    void writesDocumentation() {
        new Documenter(modules).writeDocumentation();
    }
}
