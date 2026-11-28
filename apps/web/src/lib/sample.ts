import type { ContractDocument } from '@veto/shared';
import { splitClauses } from './parsing';

export const SAMPLE_TEXT = `MUTUAL NON-DISCLOSURE AGREEMENT

1. Definition of Confidential Information
Confidential Information means any non-public information disclosed by either party, whether orally, visually or in writing, that is designated as confidential or reasonably should be understood to be confidential given its nature.

2. Term and Survival
This Agreement continues for two years from the Effective Date. The receiving party's obligations survive for five years after disclosure, except for trade secrets, which remain protected for so long as the information qualifies as a trade secret.

3. Permitted Disclosure
The receiving party may disclose Confidential Information to its employees, contractors and professional advisers who need to know it, provided they are bound by confidentiality obligations no less protective than those in this Agreement. The receiving party is liable for any breach by those persons.

4. Intellectual Property and Residuals
All intellectual property rights in Confidential Information remain with the disclosing party. The receiving party may use residuals, meaning information retained in unaided memory, for any purpose without restriction or payment, including developing competing products and services.

5. Return or Destruction
On written request, the receiving party will promptly return or destroy all Confidential Information and certify destruction in writing within ten business days.

6. Governing Law and Remedies
This Agreement is governed by the laws of the State of Delaware. The parties agree that any breach may cause irreparable harm and the disclosing party is entitled to injunctive relief without posting bond, in addition to any other remedies available at law.`;

export function sampleContract(): ContractDocument {
  return {
    id: 'sample-nda',
    name: 'Sample NDA',
    type: 'sample',
    text: SAMPLE_TEXT,
    clauses: splitClauses(SAMPLE_TEXT),
    createdAt: new Date().toISOString(),
    isSample: true,
    storageMode: 'ephemeral',
  };
}
