import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";

const SavedFiltersList = ({savedFilters, onApply, onDelete, onSave}) => (
        <div className="filters-list-container">
            <div className="filters-list">
                {savedFilters.map(({id, name}) => (
                        <div key={id} className="saved-filter-item" onClick={() => onApply(id)}>
                            {name}
                            <span
                                    className="delete-filter-span"
                                    onClick={(e) => onDelete(id, e)}
                            >
            x
          </span>
                        </div>
                ))}
            </div>
            <Button onClick={onSave}
                    size={ButtonSizeEnum.M}
                    type={ButtonTypeEnum.Transparent}>
                <Icon name="save" size={20} className='primary-icon-stroke'/>
                Save Filter
            </Button>
        </div>
);
export default SavedFiltersList;