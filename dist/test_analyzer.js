"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RequirementAnalyzer_1 = require("./core/RequirementAnalyzer");
async function testAnalyzer() {
    const analyzer = new RequirementAnalyzer_1.RequirementAnalyzer();
    const testPrompts = [
        "Build a dApp that lets users stake TRAC to vote on news article accuracy",
        "Create a product review system where users earn reputation for good reviews",
        "Make a DAO voting platform for proposal decisions"
    ];
    for (let i = 0; i < testPrompts.length; i++) {
        console.log(`\n=== Test ${i + 1}: ${testPrompts[i]} ===`);
        try {
            const requirements = await analyzer.analyze(testPrompts[i]);
            console.log('✅ SUCCESS!');
            console.log('📋 Data Models:', requirements.dataModels.map(m => m.name));
            console.log('⚙️ Business Logic:', requirements.businessLogic.operations);
            console.log('🔗 DKG Operations:', requirements.dkgOperations);
            console.log('📜 Smart Contracts:', requirements.smartContracts);
            console.log('🎨 Frontend Components:', requirements.frontendComponents);
        }
        catch (error) {
            console.log('❌ ERROR:', error);
        }
    }
}
testAnalyzer();
