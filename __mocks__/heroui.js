const React = require("react");

function Div({ children, className }) {
    return React.createElement("div", { className }, children);
}

function MockButton({
    children,
    className,
    onPress,
    onClick,
    "aria-label": ariaLabel,
    isIconOnly,
    isLoading,
    disabled,
    type,
    color,
    variant,
    ...rest
}) {
    return React.createElement(
        "button",
        {
            className,
            onClick: onPress || onClick,
            "aria-label": ariaLabel,
            disabled: disabled || isLoading,
            type: type || "button",
        },
        children
    );
}

function MockInput({ label, placeholder, value, onChange, type, name }) {
    const id = `input-${name || "field"}`;
    return React.createElement(
        "div",
        null,
        label && React.createElement("label", { htmlFor: id }, label),
        React.createElement("input", {
            id,
            type: type || "text",
            placeholder,
            value,
            onChange,
            name,
        })
    );
}

function MockTable({ children, "aria-label": ariaLabel, className }) {
    return React.createElement("table", { "aria-label": ariaLabel, className }, children);
}

function MockTableHeader({ children, columns }) {
    if (columns && typeof children === "function") {
        return React.createElement(
            "thead",
            null,
            React.createElement("tr", null, columns.map((col, i) =>
                React.cloneElement(children(col), { key: i })
            ))
        );
    }
    return React.createElement("thead", null, children);
}


function MockListBox({ children, "aria-label": ariaLabel }) {
    return React.createElement("ul", { "aria-label": ariaLabel }, children);
}
MockListBox.Item = function MockListBoxItem({ children, textValue, href }) {
    return React.createElement(
        "li",
        null,
        href ? React.createElement("a", { href }, children) : children
    );
};

const SearchFieldContext = React.createContext({});

function MockSearchField({ children, value, onChange }) {
    return React.createElement(
        SearchFieldContext.Provider,
        { value: { value, onChange } },
        React.createElement("div", null, children)
    );
}

MockSearchField.Group = function MockSearchFieldGroup({ children }) {
    return React.createElement("div", null, children);
};
MockSearchField.SearchIcon = function MockSearchFieldSearchIcon() {
    return React.createElement("span", null, "🔍");
};
MockSearchField.Input = function MockSearchFieldInput({ placeholder }) {
    const context = React.useContext(SearchFieldContext);
    return React.createElement("input", {
        type: "search",
        value: context.value || "",
        onChange: (e) => context.onChange && context.onChange(e.target.value),
        placeholder,
    });
};
MockSearchField.ClearButton = function MockSearchFieldClearButton() {
    return React.createElement("button", { type: "button" }, "Clear");
};

module.exports = {
    SearchField: MockSearchField,
    Button: MockButton,
    Card: Div,
    CardContent: Div,
    CardHeader: Div,
    CardFooter: Div,
    Input: MockInput,
    Label: ({ children, htmlFor }) => React.createElement("label", { htmlFor }, children),
    TextField: Div,
    Form: ({ children, onSubmit }) => React.createElement("form", { onSubmit }, children),
    Table: MockTable,
    // TableContent es solo un wrapper sin elemento semántico propio
    TableContent: ({ children }) => React.createElement(React.Fragment, null, children),
    TableHeader: MockTableHeader,
    TableBody: ({ children, items }) => {
        if (items && typeof children === "function") {
            return React.createElement(
                "tbody",
                null,
                items.map((item, i) =>
                    React.cloneElement(children(item), { key: i })
                )
            );
        }
        return React.createElement("tbody", null, children);
    },
    TableRow: ({ children }) => React.createElement("tr", null, children),
    TableColumn: ({ children }) => React.createElement("th", null, children),
    TableCell: ({ children }) => React.createElement("td", null, children),
    ListBox: MockListBox,
    Link: ({ children, href }) => React.createElement("a", { href }, children),
    Spinner: () => React.createElement("div", { role: "status", "aria-label": "Cargando" }),
    Badge: Div,
    Chip: Div,
};
