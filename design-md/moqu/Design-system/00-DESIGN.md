# # Design System: Woqu Design

## 00. Design Principles

> **Background**: Woqu Design is built upon the Ant Design language, extending it with a theme system and business components. This chapter integrates Ant Design’s four core values with Woqu’s integrated design philosophy, forming the design principles of Woqu Design. This system applies to all enterprise product design within the Woqu ecosystem, aiming to unify design specifications, reduce redundant production costs, and help designers focus on better user experiences.

#### 1. Natural
- The rapid iteration of the digital world makes products increasingly complex, while human attention and cognitive resources are limited. Facing this contradiction, pursuing "natural" interaction will be a lasting direction.

**Perceptual Natural**
- According to cognitive psychology, about 80% of external information is obtained through the visual channel. The most important visual elements in interface design—layout, color, illustration, icons—should fully absorb the laws of nature, thereby reducing user cognitive load and bringing authentic and smooth feelings.

**Woqu Design follows these practices**
- **8px Grid System**: All spacing and dimensions are based on multiples of 8px, creating an orderly visual rhythm
- **24‑Column Grid Layout**: Adopting a 24‑column grid system ensures robust page layout and responsive adaptation
- **Standard Color System**: Brand colors, functional colors, and neutral colors form a complete token system, ensuring clear visual hierarchy

**Behavioral Natural**
- When interacting with a system, designers should fully understand the relationships among users, system roles, and task goals, and organize system functions and services scenically.

**Woqu Design follows these practices**
- **Operation flows that match user cognition**: e.g., creating a cluster wizard uses steps to guide through complex configuration
- **Immediate feedback**: Every user action receives clear visual or message feedback
- **Reduce unnecessary operations**: Reasonable defaults and smart pre‑filling lower user burden

#### 2. Certain
- The interface is the medium through which users interact with the system—it is a means, not an end. Product interfaces created with Woqu Design should be highly certain and have low collaboration entropy.

**2.1 Certainty for Designers**
- Enterprise products are the result of division of labor; the more participants, the higher the collaboration entropy. By exploring design patterns and modular design thinking, we provide designers with sufficiently simplified design rules, components, and patterns, empowering designers and reducing collaboration entropy.

**Modular Design**:Encapsulate complex or recurring parts into modules that provide limited interfaces to interact with other modules, comprehensively reducing system complexity, improving reliability and maintainability. Designers can use existing components/templates or abstract reusable components/templates, saving unnecessary design effort while maintaining system consistency, allowing designers to focus creativity where it is most needed.

**Stay Restrained**:You can do something, but think carefully before doing it. Designers should focus on polishing the most valuable product features and express them with as few design elements as possible. As Antoine de Saint‑Exupéry said: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away."

**Woqu Design follows these practices**:
- **Complete component system**: 60+ basic components meet over 80% of enterprise application page building needs
- **Standardized spacing and dimensions**: Follows the 8px grid system, uniform button heights (32px/40px/24px) and menu item heights (40px)
- **Design token system**: Unified management of color, typography, spacing, etc., via `ConfigProvider` ensures cross‑product consistency

**2.2 Certainty for Users**
- Users’ daily work is accomplished through the collaboration of many enterprise products. Besides considering the design consistency of a single product, we should maintain good certainty across products, devices, and systems. Consistent appearance and interaction keep users familiar, improve learnability, reduce cognitive and operational costs, and increase work efficiency.

**Woqu Design follows these practices**
- **Fully compatible with Ant Design APIs**: Seamless migration and switching
- **Multiple theme support**: Default, dark, compact, and Alibaba Cloud themes, adapting to different usage scenarios
- **Consistent interaction patterns**: Core components like navigation menus, pagination, and tables behave consistently

#### 3. Meaningful
- A product or feature is created not only out of user needs but also to carry a user’s work mission. Product design should fully consider the work perspective and help users accomplish their mission. At the same time, on top of being "natural" and "certain", we should take care of users’ human needs, creating meaningful human‑computer interaction in the work process.

**3.1 Meaningful Results**
- Define goals and provide immediate feedback. Understand work goals, break them down into clear sub‑goals based on usage flows, and make every interaction revolve around achieving the main goal. Accompany each action with appropriate, immediate feedback so users clearly understand the outcome.

**Woqu Design follows these practices**
- **Clear progress indication**: Multi‑step processes like cluster creation and data migration use the Steps component to show current progress
- **Action result feedback**: Success/failure/warning states are clearly conveyed via message prompts or modals
- **Form validation hints**: Real‑time validation with clear error messages shown below input fields

**3.2 Meaningful Process**
- Appropriate challenge, full engagement. Adjust task difficulty across different scenarios, triggering functions at the right time to match user ability. Do not add unnecessary elements that distract users; let them focus on task completion rather than the interface. When the current work is neither too easy nor too difficult, with appropriate challenge that grows as users’ abilities improve, users can stay in a state of flow and gain a fulfilling work experience.

**Woqu Design follows these practices**
- **Pagination**: Large data lists use pagination to avoid information overload
- **Progressive disclosure**: Advanced configuration options are collapsed by default, users can expand as needed, reducing initial learning barriers
- **Search and filter**: Provide powerful filtering and search capabilities to help users quickly locate target content

#### 4. Growing
- The growth of enterprise product features and the evolution of user system roles go hand in hand. Designers should take responsibility for the products they create, improving the discoverability of functions and value. Design with a developmental perspective, fully considering the mutual growth of both humans and machines.

**Woqu Design follows these practices:**
- **Continuous component iteration**: The design system is continuously upgraded based on Ant Design, constantly optimized and extended
- **Theme system extensibility**: The design token system supports flexible theme customization to meet the individual needs of different product lines
- **Business component accumulation**: Higher‑level business components like `BasicLayout`, `PageContainer`, and `ProTable` are built on top of basic components, improving development efficiency

#### 5. Woqu Integrated Design Philosophy

**5.1 Integrated Design: Simplify Complexity**
- Woqu practices an **"Integrated Design"** strategy: "Leave simplicity to customers, complexity to ourselves." Use one design language and component system to solve 80% of enterprise application design problems.

**This philosophy is reflected in design through**
- **Component reuse**: Avoid duplicate design and development by using a reusable component system
- **Unified specifications**: Consistent visual and interaction specifications across product lines
- **Reduced learning cost**: Users can seamlessly migrate their operating habits when switching between different products

**5.2 High Extensibility**
- Woqu Design is highly extensible:
- **Compatible with the Ant Design ecosystem**: Inherits Ant Design’s powerful ecosystem and community support
- **Theme customization**: Supports multiple themes (default, dark, compact, Alibaba Cloud) to meet different visual needs
- **Composable components**: Basic components can be flexibly combined into complex business components, supporting rapid iteration

#### 6. Design Principles Quick Reference
| Principle      | Core Claim            | Key Design Points                                                         |
|----------------|-----------------------|---------------------------------------------------------------------------|
| **Natural**    | Follow user intuition | 8px grid, 24‑column grid, standard colors, immediate feedback             |
| **Certain**    | Reduce cognitive load | Modular design, restraint, standardized components, design tokens         |
| **Meaningful** | Enable user missions  | Clear goals, immediate feedback, appropriate challenge, full engagement   |
| **Growing**    | Continuous evolution  | Component iteration, theme extensibility, business component accumulation |
| **Integrated** | Simplify complexity   | Unified specifications, component reuse, high extensibility               |

#### 7. Summary
- Woqu Design’s design principles are built on Ant Design’s four core values—**Natural, Certain, Meaningful, Growing**—and integrate Woqu’s **"Integrated Design"** and **"Simplify Complexity"** philosophy. Together, these principles form the internal standard of the Woqu Design system, guiding everything from design specifications to component implementation. Following these principles allows designers and developers to create clear, efficient, meaningful, and sustainably evolving enterprise product interfaces.

> **Related Documentation**:
> - Ant Design Design Values: https://ant.design/docs/spec/values
> - OceanBase Design Theme System: https://design.oceanbase.com/docs/theme
> - Spacing Specification: see `DESIGN.md` (Space)
> - Grid Specification: see `DESIGN.md` (Grid)
> - Navigation Menu Specification: see `DESIGN.md` (Menu)
